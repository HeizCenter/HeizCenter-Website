// HEC-224 Teil 1 — Herkunft an jeder Formularanfrage (Kontakt, Angebot, Notfall).
// Rot, wenn: ein Formular ohne `attribution` absendet, Kampagnen-Parameter des Einstiegs nach einem Seitenwechsel
// innerhalb der Website fehlen (Kopfzeile, Link im Blog-Artikel, Knopf unter dem Rechner), die Einstiegsseite nicht
// der erste Pfad ist, die verweisende Website fehlt, die eigene Domain als verweisende Website gemeldet wird,
// eine Klick-Kennung (gclid/msclkid) im Wortlaut übertragen wird statt nur „google“/„microsoft“,
// die Cookie-Auswahl mit übertragen wird (zugesagt ist: kein Protokoll der Entscheidung auf unseren Servern),
// die Herkunft ein Neuladen übersteht (dann wäre etwas gespeichert), außer `hc_consent` irgendein Cookie,
// localStorage- oder sessionStorage-Eintrag entsteht, oder — nur lokal — eine der drei API-Routen fremde Felder,
// HTML, überlange Werte oder eine Adresse mit Parametern an den Webhook durchreicht bzw. /api/contact eine Anfrage
// ohne oder mit kaputter Herkunft ablehnt.
// Nicht geprüft: das echte n8n und Odoo (beide Betriebsarten erreichen sie nie) — dafür der Testlead nach dem Deploy.
//
// Zwei Betriebsarten:
//   ohne BASE  — startet selbst `next dev` auf Port 3123, Webhook zeigt auf einen Auffang-Server in diesem Skript
//                (N8N_WEBHOOK_BASE_URL). Geprüft wird Browser → API-Route → Webhook-Nutzlast. Es entsteht kein Lead.
//   mit BASE   — z. B. BASE=https://www.heizcenter.de: die drei /api-Aufrufe beantwortet Playwright selbst,
//                sie erreichen den Server nie. Geprüft wird, was der Browser absendet. Es entsteht kein Lead.
// Google- und Vercel-Messaufrufe werden in beiden Arten abgebrochen.
// Aufruf: node docs/qa/lead-herkunft.mjs   (Playwright global, Browser webkit)
import { webkit, devices } from '/Users/Q285389/.npm-global/lib/node_modules/playwright/index.mjs';
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const LOKAL = !process.env.BASE;
const PORT = 3123, FANG_PORT = 3124;
const base = process.env.BASE || `http://localhost:${PORT}`;
const delay = Number(process.env.DELAY || (LOKAL ? 0 : 1500));
const FANG = `http://127.0.0.1:${FANG_PORT}`;
const KLICK_ID = 'QAKLICK-7f3a91c2e5';
const HERKUNFT_FELDER = 'ad_click,landing_page,referrer_domain,utm_campaign,utm_medium,utm_source';
const WARTEN = LOKAL ? 120_000 : 30_000; // next dev übersetzt jede Seite beim ersten Aufruf

let bad = 0;
const fail = (m) => { bad++; console.log('❌ ' + m); };
const ok = (m) => console.log('✅ ' + m);
const gleich = (fall, feld, ist, soll) =>
  ist === soll ? ok(`${fall}: ${feld} = „${soll}“`) : fail(`${fall}: ${feld} = „${ist}“ statt „${soll}“`);

// Auffang-Server: nimmt Webhook-Aufrufe entgegen und liefert die Seite, von der aus der Verweis-Fall startet
const webhooks = [];
const fang = createServer((req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/webhook/leads/')) {
    let roh = '';
    req.on('data', (c) => (roh += c));
    req.on('end', () => {
      webhooks.push({ pfad: req.url, roh });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, lead_id: 'QA', message: 'QA-Auffang' }));
    });
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<!doctype html><title>QA-Verweis</title><a id="weiter" href="${base}/heizung">weiter</a>`);
});
await new Promise((r) => fang.listen(FANG_PORT, '127.0.0.1', r));

let dev = null;
const ende = async (code) => {
  fang.close();
  if (dev) { try { process.kill(-dev.pid, 'SIGTERM'); } catch { /* schon beendet */ } }
  process.exit(code);
};

if (LOKAL) {
  const belegt = await fetch(base).then(() => true, () => false);
  if (belegt) { console.log(`RESULT: FAIL (Port ${PORT} ist belegt — laufenden Server beenden, das Skript startet seinen eigenen)`); await ende(1); }
  const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  dev = spawn('npx', ['next', 'dev', '-p', String(PORT)], {
    cwd: wurzel,
    detached: true,
    stdio: 'ignore',
    env: { ...process.env, N8N_WEBHOOK_BASE_URL: FANG, NEXT_PUBLIC_GTM_ID: 'GTM-KBSNLM3Q', NEXT_TELEMETRY_DISABLED: '1' },
  });
  let bereit = false;
  for (let i = 0; i < 90 && !bereit; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    bereit = await fetch(base + '/impressum').then((r) => r.ok, () => false);
  }
  if (!bereit) { console.log('RESULT: FAIL (next dev nicht erreichbar nach 90 s)'); await ende(1); }
}

// Bricht das Skript unerwartet ab, darf next dev nicht auf dem Port liegen bleiben
process.on('uncaughtException', async (e) => { console.log(`RESULT: FAIL (Skriptfehler: ${String(e.message).split('\n')[0]})`); await ende(1); });
process.on('unhandledRejection', async (e) => { console.log(`RESULT: FAIL (Skriptfehler: ${String(e?.message ?? e).split('\n')[0]})`); await ende(1); });

const browser = await webkit.launch();

/** Frischer Browser-Kontext je Fall: eigener Arbeitsspeicher, eigene Cookies. */
async function fall(name, ablauf) {
  const ctx = await browser.newContext({ ...devices['Desktop Safari'] });
  ctx.setDefaultTimeout(WARTEN);
  ctx.setDefaultNavigationTimeout(WARTEN);
  await ctx.route(/googletagmanager\.com|google-analytics\.com|doubleclick\.net|google\.com|googleadservices\.com|\/_vercel\/(insights|speed-insights)\//, (r) => r.abort());
  if (!LOKAL) {
    await ctx.route(/\/api\/(contact|quote|emergency)$/, (r) =>
      r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, message: 'QA — nicht gesendet' }) }));
  }
  const p = await ctx.newPage();
  try {
    await ablauf(p, ctx);
    await speicherPruefen(name, p, ctx);
  } catch (e) {
    fail(`${name}: abgebrochen — ${String(e.message).split('\n')[0]}`);
  }
  await ctx.close();
  await new Promise((r) => setTimeout(r, delay));
}

async function oeffnen(p, ziel) {
  const res = await p.goto(ziel, { waitUntil: 'load' });
  if (!res || res.status() !== 200) throw new Error(`${ziel} HTTP ${res ? res.status() : 'keine Antwort'}`);
  // Banner erscheint erst nach der Hydration — zugleich das Zeichen, dass der Einstieg festgehalten ist
  await p.getByRole('button', { name: 'Ablehnen' }).waitFor();
}

/** Seitenwechsel innerhalb der Website: der Fenster-Merker muss ihn überleben, sonst war es ein Neuladen. */
async function zuKontakt(p, name, link = 'header a[href="/kontakt"]:visible') {
  await p.evaluate(() => { window.__qaMerker = 1; });
  await p.locator(link).first().click();
  await p.waitForURL(/\/kontakt/);
  await p.locator('#name').waitFor();
  const merker = await p.evaluate(() => window.__qaMerker);
  merker === 1 ? ok(`${name}: Seitenwechsel ohne Neuladen`) : fail(`${name}: Wechsel zu /kontakt hat die Seite neu geladen`);
}

async function waehlen(p, nr, eintrag) {
  await p.getByRole('tabpanel').getByRole('combobox').nth(nr).click();
  await p.getByRole('option', { name: eintrag, exact: true }).click();
}

const FELDER = {
  contact: async (p) => {
    await p.fill('#name', 'QA Herkunft');
    await p.fill('#email', 'qa-herkunft@example.com');
    await p.fill('#subject', 'QA-Lauf HEC-224');
    await p.fill('#message', 'Automatischer Prüflauf, bitte ignorieren.');
  },
  quote: async (p) => {
    await p.getByRole('tab', { name: /Angebot/ }).click();
    await p.locator('#postalCode').waitFor();
    await p.fill('#name', 'QA Herkunft');
    await p.fill('#email', 'qa-herkunft@example.com');
    await p.fill('#phone', '0000 000000');
    await p.fill('#postalCode', '00000');
    await p.fill('#city', 'Teststadt');
    await waehlen(p, 0, 'Sanitär');
  },
  emergency: async (p) => {
    await p.getByRole('tab', { name: /Notfall/ }).click();
    await p.locator('#description').waitFor();
    await p.fill('#name', 'QA Herkunft');
    await p.fill('#phone', '0000 000000');
    await p.fill('#address', 'Teststraße 1');
    await p.fill('#postalCode', '00000');
    await p.fill('#city', 'Teststadt');
    await waehlen(p, 0, 'Heizungsausfall');
    await p.fill('#description', 'Automatischer Prüflauf, bitte ignorieren.');
  },
};

/** Formular ausfüllen, absenden, Nutzlast des Browsers und (lokal) des Webhooks zurückgeben. */
async function absenden(p, name, formular) {
  await FELDER[formular](p);
  await p.locator('#gdprConsent').click();
  const vorher = webhooks.length;
  const [anfrage] = await Promise.all([
    p.waitForRequest((r) => r.url().endsWith(`/api/${formular}`) && r.method() === 'POST', { timeout: 20_000 }).catch(() => null),
    p.getByRole('tabpanel').locator('button[type="submit"]').click(),
  ]);
  if (!anfrage) {
    const fehler = await p.getByRole('tabpanel').locator('.text-red-500').allInnerTexts();
    fail(`${name}: Formular „${formular}“ hat nicht abgesendet${fehler.length ? ' — ' + fehler.join(' | ') : ''}`);
    return null;
  }
  const roh = anfrage.postData() ?? '';
  const antwort = await (await anfrage.response())?.json().catch(() => null);
  antwort?.success === true ? ok(`${name}: /api/${formular} meldet Erfolg`) : fail(`${name}: /api/${formular} meldet ${JSON.stringify(antwort)}`);
  let herkunft = null;
  try { herkunft = JSON.parse(roh).attribution ?? null; } catch { /* bleibt null */ }
  if (!herkunft) { fail(`${name}: Anfrage an /api/${formular} trägt keine Herkunft`); return null; }

  let webhook = null;
  if (LOKAL) {
    const neu = webhooks.slice(vorher);
    if (neu.length !== 1 || neu[0].pfad !== `/webhook/leads/${formular}`) {
      fail(`${name}: ${neu.length} Webhook-Aufrufe statt 1 an /webhook/leads/${formular}`);
    } else {
      webhook = neu[0].roh;
      const amWebhook = JSON.parse(webhook).attribution;
      JSON.stringify(amWebhook) === JSON.stringify(herkunft)
        ? ok(`${name}: Webhook erhält dieselbe Herkunft wie vom Browser gesendet`)
        : fail(`${name}: Webhook erhält ${JSON.stringify(amWebhook)} statt ${JSON.stringify(herkunft)}`);
    }
  }
  return { herkunft, roh, webhook };
}

function pruefen(name, ergebnis, soll) {
  if (!ergebnis) return;
  const felder = Object.keys(ergebnis.herkunft).sort().join(',');
  gleich(name, 'Felder', felder, HERKUNFT_FELDER);
  for (const [feld, wert] of Object.entries(soll)) gleich(name, feld, ergebnis.herkunft[feld], wert);
}

async function speicherPruefen(name, p, ctx) {
  const cookies = (await ctx.cookies()).map((c) => c.name);
  const { lokal, sitzung } = await p.evaluate(() => ({ lokal: Object.keys(localStorage), sitzung: Object.keys(sessionStorage) }));
  // `heizcenter-calculator-values` legt der Rechner seit jeher an (Eingaben für das Angebotsformular), nicht die Herkunft
  const BEKANNT = ['hc_consent', 'heizcenter-calculator-values'];
  const fremd = [...cookies.map((n) => `Cookie ${n}`), ...lokal.filter((k) => !BEKANNT.includes(k)).map((k) => `localStorage ${k}`), ...sitzung.map((k) => `sessionStorage ${k}`)];
  fremd.length ? fail(`${name}: auf dem Gerät gespeichert: ${fremd.join(', ')}`) : ok(`${name}: nichts Neues auf dem Gerät gespeichert`);
}

// 1 — Kampagnen-Link auf die Startseite, Zustimmung, Wechsel zu /kontakt, Kontaktformular
await fall('Kampagne', async (p) => {
  await oeffnen(p, `${base}/?utm_source=google&utm_medium=cpc&utm_campaign=${encodeURIComponent('Wärmepumpe_Augsburg|QA')}`);
  await p.getByRole('button', { name: 'Alle akzeptieren' }).click();
  await zuKontakt(p, 'Kampagne');
  pruefen('Kampagne', await absenden(p, 'Kampagne', 'contact'), {
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'Wärmepumpe_Augsburg|QA',
    landing_page: '/', referrer_domain: '', ad_click: '',
  });
});

// 2 — Anzeigenklick ohne Kampagnen-Parameter, Ablehnung, Angebotsformular: die Kennung selbst darf nirgends stehen
await fall('Anzeigenklick', async (p) => {
  await oeffnen(p, `${base}/waermepumpe?gclid=${KLICK_ID}`);
  await p.getByRole('button', { name: 'Ablehnen' }).click();
  await zuKontakt(p, 'Anzeigenklick');
  const e = await absenden(p, 'Anzeigenklick', 'quote');
  pruefen('Anzeigenklick', e, {
    utm_source: '', utm_medium: '', utm_campaign: '',
    landing_page: '/waermepumpe', ad_click: 'google',
  });
  if (e) {
    const stellen = [['Anfrage des Browsers', e.roh], ['Webhook-Nutzlast', e.webhook]].filter(([, text]) => text?.includes(KLICK_ID)).map(([wo]) => wo);
    stellen.length ? fail(`Anzeigenklick: Klick-Kennung im Wortlaut übertragen (${stellen.join(', ')})`) : ok('Anzeigenklick: Klick-Kennung wird nicht übertragen');
  }
});

// 3 — Besuch über den Link einer anderen Website, Banner unberührt, Notfallformular
await fall('Verweis', async (p) => {
  await p.goto(FANG + '/');
  await p.click('#weiter');
  await p.waitForURL(/\/heizung/);
  await p.getByRole('button', { name: 'Ablehnen' }).waitFor();
  await zuKontakt(p, 'Verweis');
  pruefen('Verweis', await absenden(p, 'Verweis', 'emergency'), {
    utm_source: '', landing_page: '/heizung', referrer_domain: '127.0.0.1', ad_click: '',
  });
});

// 4 — Bing-Anzeigenklick direkt auf /kontakt, nur Statistik erlaubt
await fall('Teilauswahl', async (p) => {
  await oeffnen(p, `${base}/kontakt?msclkid=${KLICK_ID}&utm_source=bing&utm_medium=cpc`);
  await p.getByRole('button', { name: 'Auswahl anpassen' }).click();
  await p.locator('#consent-analytics').click();
  await p.getByRole('button', { name: 'Auswahl speichern' }).click();
  const e = await absenden(p, 'Teilauswahl', 'contact');
  pruefen('Teilauswahl', e, {
    utm_source: 'bing', utm_medium: 'cpc', landing_page: '/kontakt', ad_click: 'microsoft',
  });
  if (e && (e.roh.includes(KLICK_ID) || e.webhook?.includes(KLICK_ID))) fail('Teilauswahl: Klick-Kennung im Wortlaut übertragen');
});

// 5 — Grenze des Verfahrens: nach einem Neuladen ist der Einstieg weg, weil nichts gespeichert wird.
//     Die eigene Domain darf dann nicht als verweisende Website erscheinen, sondern als „intern“.
await fall('Neuladen', async (p) => {
  await oeffnen(p, `${base}/?utm_source=google&utm_medium=cpc&utm_campaign=QA-Neuladen`);
  await p.getByRole('button', { name: 'Ablehnen' }).click();
  await p.evaluate(() => { window.location.assign('/kontakt'); });
  await p.waitForURL(/\/kontakt/);
  await p.locator('#name').waitFor();
  await p.waitForTimeout(500);
  pruefen('Neuladen', await absenden(p, 'Neuladen', 'contact'), {
    utm_source: '', utm_medium: '', utm_campaign: '', landing_page: '/kontakt', referrer_domain: 'intern', ad_click: '',
  });
});

// 6 — Einstieg auf einem Blog-Artikel, weiter über einen Link im Artikeltext (fertiges HTML, kein next/link)
await fall('Artikel-Link', async (p) => {
  await oeffnen(p, `${base}/blog/heizungsfoerderung-2027?utm_source=google&utm_medium=cpc&utm_campaign=QA-Artikel`);
  await p.getByRole('button', { name: 'Ablehnen' }).click();
  await zuKontakt(p, 'Artikel-Link', 'div.article a[href="/kontakt"]:visible');
  pruefen('Artikel-Link', await absenden(p, 'Artikel-Link', 'contact'), {
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'QA-Artikel',
    landing_page: '/blog/heizungsfoerderung-2027', referrer_domain: '', ad_click: '',
  });
});

// 7 — Einstieg auf dem Rechner, weiter über „Genaues Angebot anfragen“ ins Angebotsformular
await fall('Rechner', async (p) => {
  await oeffnen(p, `${base}/rechner?utm_source=google&utm_medium=cpc&utm_campaign=QA-Rechner&gclid=${KLICK_ID}`);
  await p.getByRole('button', { name: 'Ablehnen' }).click();
  await zuKontakt(p, 'Rechner', 'main a[href="/kontakt?tab=quote"]:visible');
  pruefen('Rechner', await absenden(p, 'Rechner', 'quote'), {
    utm_source: 'google', utm_medium: 'cpc', utm_campaign: 'QA-Rechner',
    landing_page: '/rechner', referrer_domain: '', ad_click: 'google',
  });
});

await browser.close();

// 8 — nur lokal: jede der drei API-Routen säubert, was auch immer ein Aufrufer schickt; eine fehlende oder
//     kaputte Herkunft lehnt keine Anfrage ab
if (LOKAL) {
  const person = { name: 'QA Herkunft', email: 'qa-herkunft@example.com', gdprConsent: true, honeypot: '' };
  const KOERPER = {
    contact: { ...person, phone: '', subject: 'QA-Lauf HEC-224', message: 'Automatischer Prüflauf, bitte ignorieren.' },
    quote: { ...person, phone: '0000 000000', postalCode: '00000', city: 'Teststadt', serviceType: 'sanitaer' },
    emergency: { ...person, phone: '0000 000000', address: 'Teststraße 1', postalCode: '00000', city: 'Teststadt', emergencyType: 'heizung_ausfall', description: 'Automatischer Prüflauf, bitte ignorieren.' },
  };
  let nr = 0;
  const direkt = async (formular, attribution) => {
    const vorher = webhooks.length;
    const res = await fetch(`${base}/api/${formular}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': `203.0.113.${++nr}` },
      body: JSON.stringify(attribution === undefined ? KOERPER[formular] : { ...KOERPER[formular], attribution }),
    });
    const antwort = await res.json().catch(() => null);
    const neu = webhooks.slice(vorher);
    return { erfolg: antwort?.success === true, nutzlast: neu.length === 1 ? JSON.parse(neu[0].roh) : null };
  };

  for (const formular of Object.keys(KOERPER)) {
    const name = `Säuberung /api/${formular}`;
    const boese = await direkt(formular, {
      utm_source: '<script>alert(1)</script>', utm_medium: 'x'.repeat(500), utm_campaign: 42,
      landing_page: `//evil.example/waermepumpe?gclid=${KLICK_ID}#abschnitt`, referrer_domain: 'Evil.Example/pfad?x=1',
      ad_click: KLICK_ID, consent_analytics: 'ja', consent_ads: 'granted', gclid: KLICK_ID, extra: { tief: true },
    });
    if (!boese.erfolg || !boese.nutzlast) { fail(`${name}: Anfrage mit unsauberer Herkunft wurde abgelehnt oder kam nicht am Webhook an`); continue; }
    const a = boese.nutzlast.attribution ?? {};
    gleich(name, 'Felder', Object.keys(a).sort().join(','), HERKUNFT_FELDER);
    gleich(name, 'utm_source', a.utm_source, 'scriptalert1script');
    gleich(name, 'Länge utm_medium', String(a.utm_medium?.length), '100');
    gleich(name, 'utm_campaign', a.utm_campaign, '');
    gleich(name, 'landing_page', a.landing_page, '/evil.example/waermepumpe');
    gleich(name, 'referrer_domain', a.referrer_domain, 'evil.example');
    gleich(name, 'ad_click', a.ad_click, '');
    JSON.stringify(boese.nutzlast).includes(KLICK_ID) ? fail(`${name}: Klick-Kennung erreicht den Webhook`) : ok(`${name}: Klick-Kennung erreicht den Webhook nicht`);
  }

  const rand = await direkt('contact', { utm_campaign: '  <b>  Wärme   pumpe  </b> ', landing_page: '/kontakt' });
  rand.nutzlast ? gleich('Leerraum', 'utm_campaign', rand.nutzlast.attribution?.utm_campaign, 'b Wärme pumpe b') : fail('Leerraum: kein Webhook-Aufruf');

  const kaputt = await direkt('contact', 'keine Herkunft, nur Text');
  kaputt.erfolg && kaputt.nutzlast && !('attribution' in kaputt.nutzlast)
    ? ok('Kaputte Herkunft: Anfrage geht durch, Webhook erhält kein Herkunftsfeld')
    : fail(`Kaputte Herkunft: Erfolg ${kaputt.erfolg}, Nutzlast ${JSON.stringify(kaputt.nutzlast)}`);

  const ohne = await direkt('contact', undefined);
  ohne.erfolg && ohne.nutzlast && !('attribution' in ohne.nutzlast) && ohne.nutzlast.email === person.email
    ? ok('Ohne Herkunft: Anfrage geht durch wie bisher')
    : fail(`Ohne Herkunft: Erfolg ${ohne.erfolg}, Nutzlast ${JSON.stringify(ohne.nutzlast)}`);
}

console.log(bad ? `RESULT: FAIL (${bad})` : `RESULT: PASS (${LOKAL ? 'lokal, Browser → API-Route → Webhook' : 'nur Browser-Seite, ' + base})`);
await ende(bad ? 1 : 0);
