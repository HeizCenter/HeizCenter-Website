/**
 * Herkunft einer Anfrage (HEC-224, Teil 1): über welchen Weg der Besucher kam.
 *
 * Der Einstieg wird einmal je Seitenladen aus Adresse und Referrer gelesen und
 * nur im Arbeitsspeicher gehalten — kein Cookie, kein localStorage, kein
 * sessionStorage. Er übersteht Seitenwechsel innerhalb der Website, nicht ein
 * Neuladen oder einen neuen Tab; dann steht als verweisende Website "intern".
 *
 * Klick-Kennungen (gclid usw.) werden nie übertragen, nur dass eine da war.
 * Die Cookie-Auswahl gehört nicht dazu: Die Datenschutzerklärung sagt zu, dass
 * wir sie nicht auf unseren Servern protokollieren (Teil 2, nach HEC-223).
 */

type AdClick = "google" | "microsoft" | "";

export interface LeadAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  /** Erste aufgerufene Seite, nur der Pfad */
  landing_page: string;
  /** Hostname der verweisenden Website, "intern" für die eigene, sonst "" */
  referrer_domain: string;
  ad_click: AdClick;
}

const GOOGLE_CLICK_PARAMS = ["gclid", "gbraid", "wbraid"];
const MICROSOFT_CLICK_PARAMS = ["msclkid"];

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function utmValue(value: unknown): string {
  return text(value)
    .replace(/[^A-Za-z0-9 äöüÄÖÜß_.\-|+]/g, "")
    .replace(/ +/g, " ")
    .trim()
    .slice(0, 100);
}

function pathValue(value: unknown): string {
  const path = text(value)
    .slice(0, 2000)
    .split(/[?#]/)[0]
    .replace(/[^A-Za-z0-9/_.\-~%]/g, "")
    .replace(/^\/+/, "/");
  return path.startsWith("/") ? path.slice(0, 200) : "";
}

function hostValue(value: unknown): string {
  return text(value).toLowerCase().match(/^[a-z0-9.-]{1,100}/)?.[0] ?? "";
}

function adClickValue(value: unknown): AdClick {
  const adClick = text(value);
  return adClick === "google" || adClick === "microsoft" ? adClick : "";
}

/**
 * Nimmt beliebige Eingaben und gibt nur die bekannten Felder in erlaubter Form
 * zurück. Läuft im Browser und noch einmal in den API-Routen; wirft nie, damit
 * eine kaputte Herkunft keine Anfrage verhindert.
 */
export function sanitizeAttribution(input: unknown): LeadAttribution | undefined {
  if (!input || typeof input !== "object" || Array.isArray(input)) return undefined;
  const raw = input as Record<string, unknown>;

  return {
    utm_source: utmValue(raw.utm_source),
    utm_medium: utmValue(raw.utm_medium),
    utm_campaign: utmValue(raw.utm_campaign),
    landing_page: pathValue(raw.landing_page),
    referrer_domain: hostValue(raw.referrer_domain),
    ad_click: adClickValue(raw.ad_click),
  };
}

let entry: LeadAttribution | null = null;

/** Hostname der verweisenden Website; "intern", wenn es die eigene ist (Neuladen, neuer Tab). */
function referrerHost(): string {
  try {
    if (!document.referrer) return "";
    const host = new URL(document.referrer).hostname;
    return host === window.location.hostname ? "intern" : host;
  } catch {
    return "";
  }
}

/** Nur welcher Anbieter geklickt wurde, nie die Kennung selbst; Google hat Vorrang. */
function adClickFromParams(params: URLSearchParams): AdClick {
  if (GOOGLE_CLICK_PARAMS.some((name) => params.has(name))) return "google";
  if (MICROSOFT_CLICK_PARAMS.some((name) => params.has(name))) return "microsoft";
  return "";
}

/** Einstieg festhalten — wirkt nur beim ersten Aufruf nach dem Laden der Seite. */
export function captureEntry(): void {
  if (entry || typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);

  entry = {
    utm_source: params.get("utm_source") ?? "",
    utm_medium: params.get("utm_medium") ?? "",
    utm_campaign: params.get("utm_campaign") ?? "",
    landing_page: window.location.pathname,
    referrer_domain: referrerHost(),
    ad_click: adClickFromParams(params),
  };
}

/** Herkunft für das Absenden eines Formulars: der festgehaltene Einstieg, gesäubert. */
export function getLeadAttribution(): LeadAttribution | undefined {
  captureEntry();
  return sanitizeAttribution(entry);
}
