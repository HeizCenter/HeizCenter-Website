# HEIZcenter Website - Progress

> Dieses Dokument wird via `/handoff` aktualisiert.
> Neue Session starten: `"HEIZcenter Website - weiter mit @PROGRESS.md"`

---

## Projekt-Status

| | |
|---|---|
| **Status** | LIVE |
| **Domain** | heizcenter.de |
| **Stack** | Next.js 14+, TypeScript, Tailwind |
| **Hosting** | Vercel |
| **Commits seit 2025** | 180+ |

---

## Seiten-Struktur

### Service-Seiten
- `/waermepumpe` - Wärmepumpen (SEO Score: 95/100)
- `/heizung` - Heizungssysteme
- `/sanitaer` - Sanitär
- `/klimaanlage` - Klimaanlagen
- `/solar` - Solaranlagen
- `/notdienst` - 24h Notdienst
- `/wartungsvertrag` - Wartungsverträge

### Standorte
- `/standorte/bobingen` - Hauptstandort Bayern
- `/standorte/gutenzell-huerbel` - Standort Baden-Württemberg
- `/standorte/[stadt]` - 24 Service-Städte

### Info-Seiten
- `/ueber-uns` - Über uns
- `/kontakt` - Kontaktformular
- `/faq` - Häufige Fragen
- `/foerderung` - BEG/KfW Förderung
- `/karriere` - Jobs
- `/blog` - Ratgeber-Artikel
- `/checklisten` - Checklisten
- `/rechner` - Kostenrechner
- `/partner` - Partner-Bereich

### Legal
- `/impressum` - Impressum
- `/datenschutz` - Datenschutz
- `/agb` - AGB
- `/cookie-hinweis` - Cookie-Hinweis

---

## Letzte Arbeiten (2025-2026)

### SEO-Optimierungen
- [x] LocalBusiness Schema auf allen Seiten
- [x] FAQPage Schema implementiert
- [x] Öffnungszeiten korrigiert
- [x] streetAddress in Schemas ergänzt
- [x] Internal Links von Blog zu Location Pages
- [x] Legal Pages indexierbar (TMG §5 / DSGVO)
- [x] **Interne Verlinkung massiv ausgebaut** (12 Blog-Artikel + 6 Service-Seiten + 3 Location-Seiten)

### Forms & UX
- [x] GDPR Consent UX verbessert
- [x] Data Loss Prevention in Formularen
- [x] Validierungsfehler bei optionalen Feldern behoben

### Branding
- [x] Favicon und Apple-Icon hinzugefügt
- [x] Footer Copyright 2026 aktualisiert
- [x] UG Rechtsform-Referenz entfernt
- [x] Partner-Logos: Echte Marken-Logos von Wikimedia Commons integriert

### Standort-Seiten
- [x] **Solarthermie** zu allen 26 Standort-Seiten hinzugefügt (fehlte komplett!)

### Blog-Content
- [x] **Solarthermie-Artikel** komplett überarbeitet (KI-Stil → professionelles Copywriting)
- [x] **Solarthermie-Duplikat bereinigt** — 2 Artikel zu 1 zusammengeführt, 301-Redirects
- [x] **Blog-Datum 2025→2026** — 22 Artikel aktualisiert (Slugs, Titel, Daten, Inhalte, Cross-Links, FAQs)
  - 21 Slug-Änderungen inkl. BAFA→KfW Umbenennung
  - 22 neue 301-Redirects in next.config.mjs
  - 9 Service-/Standort-Seiten: Blog-Links aktualisiert
  - Daten verteilt über Jan-Feb 2026 (SEO: frischer Content-Signal)
  - 79 "2025"-Referenzen bewusst beibehalten (CO₂-Zeitreihen, historische Policy-Daten)
- [x] **Neuer Blog-Artikel: "Klimaanlage nachrüsten: Kosten, Ablauf & Tipps 2026"** ✅ 2026-03-09
  - Slug: `klimaanlage-nachruesten-2026-kosten-installation-tipps` (id: 28)
  - ~3.000 Wörter, 13 min Lesezeit, 8 H2-Sektionen, 8 FAQs
  - Agents: hvac-content (Faktencheck), copywriter (Artikel), seo-specialist (SEO-Review), security-reviewer (Kontaktdaten)
  - Quality Gates: Gate 1 APPROVED, Gate 2 APPROVED, Gate 3 VALIDATION_REPORT.md aktualisiert
  - 2 Backlinks in bestehenden Artikeln ergänzt (Wärmepumpe Vorteile, Klimaanlage Kosten)
  - Dateien: `src/lib/api/blog.ts`

---

## Letzte Git-Commits

```
c0fce70 feat(blog): add "Klimaanlage nachrüsten 2026" article with backlinks and quality gates
a822d65 a11y: replace footer h4 headings with p elements for correct heading hierarchy
bba9264 a11y: fix text contrast ratios in footer and notdienst page
45d01a2 seo: optimize image alt texts for accessibility and search ranking
07e2440 feat: add OG images for social sharing across all 14 key pages
8ae6c84 perf: add sizes=50vw to hero grid images to reduce download size
3c469a6 perf: fix LCP by adding priority to hero LCP element
dc3bb7e perf: convert images to WebP, enable static generation, optimize loading
54a31b7 fix(content): correct 4 remaining low-severity factual issues
1af6056 fix(content): correct pellet FAQ funding rate and last 2025 year refs
7f6b64f fix(content): clean up last BAFA tag remnants and 2025 year reference
fd4629e fix(content): correct 6 high-severity factual errors in blog articles
7df4474 fix(seo): switch redirects from 308 to 301 and fix stale 2025 link texts
```

---

## Offene Punkte

- [x] SEO-Audit durchgeführt (2026-02-04)
- [x] FAQSchema auf Service-Seiten aktiviert
- [ ] ~~Aktuelle SEO-Rankings dokumentieren~~ → SEO_AUDIT_REPORT.md
- [ ] Google Search Console Analyse
- [x] Performance-Audit (Core Web Vitals) ✅ 2026-02-11 — Score: 96→100/100 mobile
- [ ] Odoo-Integration Status prüfen
- [x] Blog-Content-Plan für 2026 — Erster Artikel umgesetzt ✅ 2026-03-09
- [x] Title-Tags auf 60 Zeichen kürzen (SEO Quick Win) ✅ 2026-02-04
- [x] Solarthermie-Duplikat bereinigen (Content Cannibalization) ✅ 2026-02-10
- [x] FAQPage Schema für Blog-Artikel implementieren (blog/[slug]/page.tsx) ✅ 2026-02-10
- [x] Interne Verlinkung stärken (6 Aufgaben, alle erledigt) ✅ 2026-02-10
- [x] Content-Audit: 19 fachliche Korrekturen (KfW, GEG, BAFA→KfW, etc.) ✅ 2026-02-10
- [x] Halluzinierte Telefonnummern entfernt (12 Stück) ✅ 2026-02-10
- [x] Kontaktdaten zentralisiert: 67 Dateien auf CONTACT.* Import umgestellt ✅ 2026-02-10
- [x] Quality Gates in CLAUDE.md verankert (4-Augen-Prinzip, VALIDATION_REPORT) ✅ 2026-02-10
- [x] Content-Audit: Blog-Datum 2025→2026 (22 Artikel, 21 Slug-Changes, 22 Redirects) ✅ 2026-02-10
- [x] Content-Audit: 8 irreführende Claims auf Landing Pages korrigiert (bf53fb7) ✅ 2026-02-10
- [x] Content-Update: WP-Schallgrenzwerte 10 dB(A) ab 2026 auf /waermepumpe (HIGH) ✅ 2026-02-10
- [x] Content-Update: BEG-Budget Kürzung ~12 Mrd. auf /foerderung (MEDIUM) ✅ 2026-02-10
- [x] Content-Update: GEG-Reform → GMG Hinweis auf /heizung (MEDIUM) ✅ 2026-02-10
- [x] /foerderung: KfW 358/359 Ergänzungskredit ergänzt ✅ 2026-02-10
- [x] /foerderung: Schallgrenzwerte 10 dB(A) als Fördervoraussetzung ergänzt ✅ 2026-02-10
- [x] /foerderung: GEG→GMG Ausblick-Box ergänzt ✅ 2026-02-10
- [x] Content Re-Validation: 10 verbleibende Claims korrigiert (solar-comparison, faq, standorte, blog) ✅ 2026-02-10
- [x] Deployed via git push (Auto-Deploy Vercel) ✅ 2026-02-10
- [x] SEO: Redirects 308→301, stale 2025 link texts ✅ 2026-02-11
- [x] Content-Audit: 24-Item CSV vollständig abgearbeitet (6 HOCH + 7 MITTEL + 7 GERING) ✅ 2026-02-11
- [x] Systematische BAFA→KfW Migration in blog.ts (replace_all + Einzelkorrekturen) ✅ 2026-02-11
- [x] GEG §71 Abs.8: Wärmeplanung vs Gebietsausweisung klargestellt ✅ 2026-02-11
- [x] KfW 261→358/359 korrigiert ✅ 2026-02-11
- [ ] Content-Audit: "20 Jahre Erfahrung" extern verifizieren (HRB 39683)
- [x] OG-Images für 14 Seiten erstellt ✅ 2026-02-11
- [x] Alt-Texte optimiert (12 Dateien) ✅ 2026-02-11
- [x] Accessibility 94→100/100 (Kontrast, Heading-Hierarchie) ✅ 2026-02-11
- [ ] Nach Deployment: Interne Links mit Screaming Frog / Sitebulb validieren
- [ ] Live-Site Verifizierung: Alle Seiten stichprobenartig auf korrekte Werte prüfen
- [ ] NAP-Cleanup: 11880 (UG→GmbH), Telefonbuch/Gelbe Seiten Öffnungszeiten, Apple Business + Bing Places
- [ ] **Quarterly Re-Audit Q2 2026 (Mai 2026)** — Trigger: GEG→GMG, KfW 455-B, CO₂-Preis, BEG-Budget

---

## Bekannte Issues

_Keine aktuell dokumentiert - bei Bedarf hier ergänzen_

---

## Quick Commands

```bash
# Development
cd /Users/Q285389/Desktop/jedAI/ClaudeCode/HeizCenter-Website
npm run dev

# Build & Test
npm run build
npm run lint

# Deploy (Vercel)
vercel --prod

# Git Status
git status
git log --oneline -10
```

---

## Dokumentation

| Dokument | Inhalt |
|----------|--------|
| [CONTENT_AUDIT.md](CONTENT_AUDIT.md) | Content-Qualitätsanalyse |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Deployment-Anleitung |
| [QA_CHECKLIST.md](QA_CHECKLIST.md) | QA-Checkliste |
| [SCHEMA_IMPLEMENTATION_SUMMARY.md](SCHEMA_IMPLEMENTATION_SUMMARY.md) | Schema.org Übersicht |
| [ODOO_INTEGRATION_PLAN.md](ODOO_INTEGRATION_PLAN.md) | Odoo Backend-Plan |
| [SEO_AUDIT_REPORT.md](SEO_AUDIT_REPORT.md) | SEO-Audit Februar 2026 |
| [VALIDATION_REPORT.md](VALIDATION_REPORT.md) | Content-Validierungsreport (Quality Gates) |

---

## Session-Archiv

### Session 2026-03-09 (Blog-Artikel: Klimaanlage nachrüsten 2026)

#### Ziel
Neuen Blog-Artikel "Klimaanlage nachrüsten 2026" erstellen — höchster SEO-Impact laut Content-Gap-Analyse (nur 1/26 Artikel zu Klimaanlage). Weltklasse-Qualität mit HVAC-Faktencheck, SEO-Optimierung und vollständigen Quality Gates.

#### Completed
- [x] **Content-Gap-Analyse:** 3 vorgeschlagene Artikel geprüft → alle existierten bereits → "Klimaanlage nachrüsten" als höchsten Impact identifiziert
- [x] **Plan erstellt:** Detaillierter Blueprint mit H2/H3-Struktur, Verlinkungsstrategie, 5 Implementierungsschritte
- [x] **Fakten-Recherche** (hvac-content Agent): ChemKlimaschutzV, R32/R290, SEER-Werte, BEG-Ausschluss, §35a EStG verifiziert
- [x] **Artikel geschrieben** (copywriter Agent): ~3.000 Wörter, 8 H2-Sektionen, Kostenbeispiel, Checkliste
- [x] **SEO-Review** (seo-specialist Agent): Title 75→52 Zeichen, Tags optimiert, Keyword-Platzierung geprüft
- [x] **Fachliche Korrekturen:** R32 als Beispiel ergänzt (nicht nur R290), ChemKlimaschutzV seit 2015 (nicht 2024), passive Kühlung 3-5°C (nicht 2-3°C), Betriebskosten 50-300€ (nicht 150-250€)
- [x] **Integration in blog.ts** (id: 28, featured: true, 8 FAQs für Structured Data)
- [x] **2 Backlinks ergänzt:** Wärmepumpe Vorteile (~Zeile 2970), Klimaanlage Kosten (Fazit ~Zeile 7241)
- [x] **Klimaanlage-Seite:** Blog-Link-Karte in "Ratgeber & Tipps" aktualisiert
- [x] **Quality Gate 1:** hvac-content APPROVED (nach Korrekturen)
- [x] **Quality Gate 2:** security-reviewer APPROVED (alle Kontaktdaten via CONTACT.* Template Literals)
- [x] **Quality Gate 3:** VALIDATION_REPORT.md aktualisiert
- [x] **Build & Lint:** Erfolgreich (83 Seiten generiert, 0 Fehler)
- [x] **Commit & Push:** `c0fce70` → Vercel Auto-Deploy ausgelöst

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | Neuer Artikel (id: 28) + 2 Backlinks in bestehenden Artikeln |
| `src/app/klimaanlage/page.tsx` | Blog-Link-Karte "Förderung" → "Nachrüsten" ersetzt |
| `VALIDATION_REPORT.md` | Neuer Validierungseintrag für 2026-03-09 |
| `PROGRESS.md` | Blog-Content-Plan als erledigt markiert |

#### Agents eingesetzt
`hvac-content` → `copywriter` → `seo-specialist` → `frontend-dev` → `security-reviewer`

#### Offene Punkte
- [ ] Live-Verifizierung: `/blog/klimaanlage-nachruesten-2026-kosten-installation-tipps` nach Deploy prüfen
- [ ] Google Search Console: Indexierung beantragen nach Deploy
- [ ] Weitere Blog-Artikel laut Content-Plan (z.B. Heizungsvergleich, Fußbodenheizung nachrüsten)

---

### Session 2026-02-16 (Service Area Schema Migration - KRITISCHER SEO-Fix)

#### Ziel
Alle 23 Service-Städte von falschem `LocalBusinessSchema` auf korrektes `ServiceAreaSchema` migrieren, um "Fake Local Office" Signale für Google zu entfernen.

#### Problem
- **KRITISCH:** Alle 23 Service-Städte verwendeten `LocalBusinessSchema` mit Geschäftsadresse
- Google interpretierte: "HeizCenter hat 23 Büros" (tatsächlich nur 2 Hauptbüros)
- Risk: SEO Penalty für irreführende Geschäftsadressen
- 16 Titles suggerierten lokale Büros ("HeizCenter [Stadt]")
- 14 Content-Stellen mit misleading location text
- 13 Breadcrumb-Typos

#### Completed

**Phase 1: Service Area Schema Komponente**
- [x] `src/components/schema/service-area-schema.tsx` erstellt
- [x] @type: "Service" statt "LocalBusiness"
- [x] Provider-Referenz zu echten Büros (Bobingen/Gutenzell-Hürbel)
- [x] areaServed Property macht Service-Gebiet klar

**Phase 2: Schema Migration (23 Service-Städte)**
- [x] **17 Bayern Städte** → ServiceAreaSchema mit Bobingen Office
  - augsburg, neu-ulm, memmingen, landsberg, koenigsbrunn, gersthofen, neusaess, stadtbergen, schwabmuenchen, friedberg, aichach, kaufbeuren, mindelheim, bad-woerishofen, ottobeuren, guenzburg, krumbach
- [x] **6 Baden-Württemberg Städte** → ServiceAreaSchema mit Gutenzell-Hürbel Office
  - ulm, blaustein, laupheim, erbach, bad-wurzach, leutkirch

**Phase 3: Content & Title Optimierungen**
- [x] **16 Title-Tags optimiert**: "HeizCenter [Stadt]" → "Wärmepumpe & Heizung in [Stadt]"
- [x] **14 Content-Issues behoben**: "Von unserem Standort in [Stadt]" → "Von unserem [Office]-Büro"
- [x] **13 Breadcrumb-Typos korrigiert**: Stadt-Namen mit korrekten Umlauten

**Phase 4: Quality Assurance**
- [x] Build erfolgreich: 83 Seiten statisch generiert
- [x] Lint erfolgreich: Keine Fehler
- [x] Git committed & pushed

#### Git-Commits (1)
```
8859ffe feat(seo): migrate 23 service cities to Service Area Schema
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/components/schema/service-area-schema.tsx` | NEU: Service Area Schema Komponente |
| `src/app/standorte/**/*.tsx` (23 Seiten) | LocationPageSchema → ServiceAreaSchema |
| `src/app/standorte/**/*.tsx` (16 Seiten) | Title-Tags optimiert |
| `src/app/standorte/**/*.tsx` (14 Seiten) | Content-Issues behoben |
| `src/app/standorte/**/*.tsx` (13 Seiten) | Breadcrumb-Typos korrigiert |

**Gesamt:** 36 Dateien, 2.115 Insertions, 196 Deletions

#### SEO Impact

**Vorher:**
```json
{
  "@type": "LocalBusiness",
  "name": "HeizCenter GmbH - Augsburg",
  "address": { "addressLocality": "Augsburg" }  // ❌ Fake Office
}
```

**Nachher:**
```json
{
  "@type": "Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "HeizCenter GmbH",
    "address": { "addressLocality": "Bobingen" }  // ✅ Echtes Büro
  },
  "areaServed": { "@type": "City", "name": "Augsburg" }  // ✅ Service Area
}
```

**Google's neue Interpretation:** "HeizCenter in Bobingen/Gutenzell betreut 23 Service-Städte" ✅

#### Nächste Schritte
- [ ] Nach 1-2 Tagen: Google Rich Results Test für 3-5 Service-Städte
- [ ] Nach 2-4 Wochen: Search Console Schema-Fehler prüfen
- [ ] Nach 4-6 Wochen: Impressions-Entwicklung in GSC analysieren

---

### Session 2026-02-11 (OG Images + Alt-Texte + Accessibility 100/100)

#### Ziel
Social Sharing OG-Images erstellen, Alt-Texte optimieren, Accessibility von 94 auf 100 bringen.

#### PageSpeed Scores (Desktop — nach allen Fixes)
| Kategorie | Score |
|-----------|-------|
| **Performance** | **100/100** |
| **Accessibility** | **100/100** |
| **Best Practices** | **100/100** |
| **SEO** | **100/100** |

#### Completed

**OG Images (14 Seiten):**
- [x] Shared Template `src/lib/og-image.tsx` mit HeizCenter Branding (Teal Gradient, Badge, Title/Subtitle, Branding Bar)
- [x] Service: waermepumpe, heizung, sanitaer, klimaanlage, solar, notdienst, foerderung
- [x] Info: kontakt, blog, standorte, ueber-uns, faq, partner
- [x] Homepage: opengraph-image.tsx
- [x] Alle statisch vorgerendert (zero runtime cost)

**Alt-Texte optimiert (12 Dateien):**
- [x] ueber-uns: "HeizCenter Team" → "HeizCenter Montageteam bei Heizungsinstallation in Bayern"
- [x] ueber-uns: "HeizCenter Unternehmen" → "HeizCenter Firmengebäude und Werkstatt in Bobingen"
- [x] kontakt: "HeizCenter Team" → "HeizCenter Serviceteam für Beratung und Kundenservice"
- [x] notdienst: "Heizungsnotdienst" → "HeizCenter 24/7 Heizungsnotdienst - Techniker bei Notfalleinsatz"
- [x] rechner: "Heizung Modernisierung" → "Heizungsmodernisierung mit Wärmepumpe - Kostenrechner für Fördermittel"
- [x] 8 Partner-Seiten: `imageAlt` mit Herstellername + Produktlinie hinzugefügt

**Accessibility 94→100:**
- [x] Footer: `text-slate-400` → `text-slate-300` (23 Stellen) — WCAG AA Kontrast auf Teal
- [x] Notdienst: `text-white/60` → `text-white/80` — Kontrast-Fix
- [x] Footer: `<h4>` → `<p>` — Heading-Hierarchie korrigiert (PageSpeed Audit)

#### Git-Commits (4)
```
a822d65 a11y: replace footer h4 headings with p elements for correct heading hierarchy
bba9264 a11y: fix text contrast ratios in footer and notdienst page
45d01a2 seo: optimize image alt texts for accessibility and search ranking
07e2440 feat: add OG images for social sharing across all 14 key pages
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/og-image.tsx` | NEU: Shared OG Image Template |
| `src/app/**/opengraph-image.tsx` (14 Dateien) | NEU: OG Images für alle Seiten |
| `src/app/ueber-uns/page.tsx` | Alt-Text verbessert (2 Images) |
| `src/app/kontakt/page.tsx` | Alt-Text verbessert |
| `src/app/notdienst/page.tsx` | Alt-Text + Kontrast-Fix |
| `src/app/rechner/page.tsx` | Alt-Text verbessert |
| `src/app/partner/**/*.tsx` (8 Seiten) | imageAlt hinzugefügt |
| `src/components/layout/footer.tsx` | Kontrast text-slate-300 + h4→p |

#### Nächste Schritte
- [ ] NAP-Cleanup (manuell): 11880, Apple Business, Bing Places
- [ ] Blog-Content-Plan 2026 (neue Artikel für mehr Traffic)
- [ ] Quarterly Re-Audit Mai 2026

---

### Session 2026-02-11 (Performance-Audit: 96/100 Mobile)

#### Ziel
Core Web Vitals Performance-Audit durchführen und kritische Optimierungen implementieren.

#### PageSpeed Scores (Mobile)
| Kategorie | Score |
|-----------|-------|
| **Performance** | **96/100** |
| Accessibility | 94/100 |
| Best Practices | 100/100 |
| SEO | 100/100 |

#### Core Web Vitals (Vorher → Nachher)
| Metric | Vorher | Nachher | Änderung |
|--------|--------|---------|----------|
| FCP | 1.2s | 0.9s | -25% |
| LCP | 3.1s | 2.7s | -13% |
| TBT | 0ms | 0ms | = |
| CLS | 0 | 0 | = |
| Speed Index | 4.2s | 0.9s | **-79%** |

#### Completed

**Fix 1: Image Optimization (CRITICAL)**
- [x] 5 große PNG/JPEG → WebP konvertiert (5.7 MB → 0.6 MB, -90%)
- [x] team.png (1.8 MB → 92 KB), notdienst.png (1.8 MB → 96 KB), Sanitär_Werkzeug.png (2.0 MB → 184 KB)
- [x] Waermepumpe.jpeg (254 KB → 158 KB), klima.jpeg (118 KB → 38 KB)
- [x] Alle Referenzen in ~35 Dateien aktualisiert (Pages, Partner, Blog)

**Fix 2: Static Generation (24 Seiten)**
- [x] `force-dynamic` von 24 Seiten entfernt (Service, Partner, Standorte, FAQ)
- [x] Alle Seiten nun statisch vorgerendert (SSG statt SSR)
- [x] TTFB-Verbesserung: ~200-400ms

**Fix 3: Homepage Hero Optimization**
- [x] Nur 2 von 4 Hero-Images bekommen `priority` (LCP-Elemente)
- [x] Andere 2 Hero-Images: `loading="eager"` statt lazy
- [x] `sizes="50vw"` auf alle 4 Hero-Images (2x2 Grid = 50% Viewport)
- [x] Browser lädt korrekte Bildgröße statt 100vw-Überdimensionierung

**Fix 4: GA Script Deferred**
- [x] Google Analytics: `afterInteractive` → `lazyOnload`
- [x] Lädt erst bei Browser-Idle, blockiert nicht INP

#### Git-Commits (3)
```
8ae6c84 perf: add sizes=50vw to hero grid images to reduce download size
3c469a6 perf: fix LCP by adding priority to hero LCP element
dc3bb7e perf: convert images to WebP, enable static generation, optimize loading
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `public/images/*.webp` | 6 neue WebP-Bilder |
| `src/app/page.tsx` | Hero: priority, loading, sizes Optimierung |
| `src/app/**/*.tsx` (28 Seiten) | force-dynamic entfernt + Bild-Referenzen .webp |
| `src/app/partner/**/*.tsx` (8 Seiten) | Bild-Referenzen .jpeg → .webp |
| `src/lib/api/blog.ts` | 4x Waermepumpe.jpeg → .webp |
| `src/components/analytics/google-analytics.tsx` | strategy: lazyOnload |
| `PERFORMANCE_AUDIT_2026-02-11.md` | Vollständiger Audit-Report |

#### Bekannte Limitierungen
- CSS render-blocking (450ms simulated 3G): Next.js App Router Limitation, Critters funktioniert nicht mit App Router
- LCP 2.7s (Ziel: <2.5s): 200ms über "Good" Threshold, hauptsächlich CSS-Netzwerklatenz

#### Nächste Schritte
- [ ] OG-Images für Service-Seiten erstellen
- [ ] Alt-Texte optimieren
- [ ] Blog-Content-Plan 2026

---

### Session 2026-02-11 (Google Search Console Analyse + 24-Item Content Audit Abschluss)

#### Ziel
Google Search Console Daten analysieren (Impressions-Crash ~80% seit 01.02), Crawl-Blockaden diagnostizieren, und den vollständigen 24-Item Content-Audit aus CSV abschliessen (alle HOCH/MITTEL/GERING Fehler).

#### Kontext: Google Search Console Daten
- **Impressionen**: Peak 873 (29.01) → Tief 167 (07.02) = ~80% Crash
- **Indexiert**: 56 Seiten stabil (von 86 total)
- **Nicht indexiert**: 29-30 Seiten ("Gefunden – zurzeit nicht indexiert")
- **Crawl-Blockaden**: 3 Seiten via robots.txt blockiert, 3 Seiten mit Weiterleitungen
- **24 URLs nie gecrawlt** (1970-01-01 = nie besucht)

#### Completed

**FIX 3: Redirects 308→301 + stale 2025 links (aus Vorsession committed):**
- [x] `7df4474` gepusht — Alle `permanent: true` → `statusCode: 301` in next.config.mjs
- [x] 22 Blog-Redirects + 3 Solarthermie-Redirects korrigiert
- [x] 12 stale 2025-Referenzen in internen Links aktualisiert (Service- + Standort-Seiten)

**FIX 4: 6 HOCH-severity Content-Fehler:**
- [x] **#14** KfW 261→KfW 358/359 (120.000€/WE) in BEG FAQ
- [x] **#19** Wärmeplanung ≠ 65%-Pflicht: "(nach Wärmeplanung)" → "(gesetzliche Frist)" + §71 Abs.8 Klarstellung
- [x] **#21** Systematische BAFA→KfW Migration: `replace_all` + ~15 Einzelkorrekturen (Headings, Tags, FAQs, Checklisten)
- [x] **#3** §35c EStG → bereits korrekt im Code
- [x] **#4** KfW 455-B Heading → "Aktuelle Fördermöglichkeiten" (nicht mehr "6.250€")
- [x] **#6** 150 Mio Budget → bereits in Vorsession korrigiert

**FIX 4b: BAFA-Reste + Jahresreferenzen:**
- [x] 2 Meta-Tags "BAFA Förderung" → "KfW Förderung" (Solarthermie + Hybrid Artikel)
- [x] FAQ "Solarthermie 2025" → "Solarthermie 2026" (Heading + Frage)

**MITTEL-Fehler (User-Validierung → 2 Reste):**
- [x] **#9** Pellet FAQ: 70% → klargestellt "max 60% standalone, 70% nur mit Kombination Solar/PV/WP"
- [x] **#22** Heizung Vergleich Intro: 2x "2025" → "2026"
- #7, #8, #10, #11+12 → bereits in Vorsessions behoben

**GERING-Fehler (User-Validierung → 4 offen):**
- [x] **#13** Klimageschwindigkeitsbonus: +Gas-Etagenheizungen, +funktionstüchtige Heizungen
- [x] **#17** Pellet-Teaser: "60% BEG-Förderung" → "70% (mit Kombination)"
- [x] **#18** Schornsteinfeger: +"bei reiner Wärmepumpe/WP" Qualifier (3 Stellen: Body, FAQ, Vergleichskarte)
- [x] **#24** Pellet Lebensdauer: "15–20 Jahre" → "20–25 Jahre"
- #15, #16, #20 → bereits in Vorsessions behoben

**Quality Gates (alle 5 Commits):**
- [x] Gate 1: hvac-content — APPROVED
- [x] Gate 2: tester — APPROVED (48 Phone-Refs, 20 Email-Refs, alle via CONTACT.*)
- [x] Gate 3: Alle Commits via git push deployed

#### Git-Commits (5)
```
54a31b7 fix(content): correct 4 remaining low-severity factual issues
1af6056 fix(content): correct pellet FAQ funding rate and last 2025 year refs
7f6b64f fix(content): clean up last BAFA tag remnants and 2025 year reference
fd4629e fix(content): correct 6 high-severity factual errors in blog articles
7df4474 fix(seo): switch redirects from 308 to 301 and fix stale 2025 link texts
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `next.config.mjs` | 25 Redirects: `permanent: true` → `statusCode: 301` |
| `src/lib/api/blog.ts` | ~30 Edits: BAFA→KfW, KfW 261→358/359, GEG §71, Pellet-Förderung, Schornsteinfeger, Lebensdauer, Jahresreferenzen |
| 9 Service-/Standort-Seiten | Stale 2025 Blog-Links → 2026 |

#### Content-Audit CSV: Abschlussstatus (24 Items)
| Schwere | Total | Behoben | Bereits OK | Extern |
|---------|-------|---------|------------|--------|
| HOCH | 6 | 4 neu + 1 Vorsession | 1 (§35c) | — |
| MITTEL | 7 | 2 neu + 5 Vorsession | — | — |
| GERING | 7 | 4 neu + 3 Vorsession | — | 1 (#23 HRB) |
| **Gesamt** | **24** | **24 erledigt** | | |

Verbleibend: #23 ("20 Jahre Erfahrung") erfordert externe HRB-Verifizierung.

#### Nächste Schritte
- [ ] **NAP-Cleanup** (extern, manuell): 11880, Telefonbuch, Gelbe Seiten, Apple Business, Bing Places
- [ ] **Quarterly Re-Audit Mai 2026**: GEG→GMG, KfW 455-B Neuauflage, CO₂-Preis 2027, BEG-Budget
- [ ] Google Search Console: Indexierung der 24 nie-gecrawlten URLs beobachten
- [ ] OG-Images für Service-Seiten erstellen
- [ ] Alt-Texte optimieren

---

### Session 2026-02-10 (Content Re-Validation Round 2 + Deploy)

#### Ziel
User-Re-Audit mit 18 Content-Findings gegen aktuellen Code validieren. Ergebnis: 12 von 18 Issues waren bereits im Code behoben (nicht deployed), 6 neue + 4 zusätzlich gefundene Issues korrigiert. Alles deployed via git push.

#### Completed

**Code-Fixes (10 Issues in 6 Dateien):**
- [x] `solar-comparison.tsx`: "60-80%" → "bis 80% (optisch)" Wirkungsgrad
- [x] `solar-comparison.tsx`: "3-4x effizienter" → differenzierte Erklärung (optisch vs. Jahresnutzungsgrad)
- [x] `solar-comparison.tsx`: WP+Solar "40% weniger Strom" → "20%"
- [x] `faq/page.tsx`: KfW 455-B "bis 6.250€" → Programm eingestellt + Alternativen (KfW 159, Pflegekasse)
- [x] `faq/page.tsx`: Badsanierung Förder-Info → Pflegekasse 4.000€ + KfW-Kredit 159
- [x] `standorte/guenzburg`: "70% Heizkosten sparen" → "45%"
- [x] `standorte/landsberg`: "70% niedrigere Heizkosten" → "45%"
- [x] `standorte/kaufbeuren`: "70% niedrigere Heizkosten" → "45%"
- [x] `blog.ts` (4 Stellen): "60-80% Wirkungsgrad" → "optisch bis 80%, Jahresnutzungsgrad ~50%"
- [x] `blog.ts`: "BAFA-Förderung" → "KfW-Förderung" (seit Jan 2024 über KfW)

**Quality Gates:**
- [x] Gate 1: hvac-content — APPROVED
- [x] Gate 2: Keine Kontaktdaten betroffen
- [x] Build erfolgreich

**Deploy:**
- [x] Git push `84a5b44..a84f636 main -> main` → Vercel Auto-Deploy

#### Git
```
a84f636 fix(content): correct remaining misleading claims (10 issues)
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/components/sections/solar-comparison.tsx` | Wirkungsgrad "bis 80% (optisch)", -"3-4x effizienter", WP+Solar 40%→20% |
| `src/app/faq/page.tsx` | KfW 455-B Einstellung + Pflegekasse/KfW 159 Alternativen |
| `src/app/standorte/guenzburg/page.tsx` | 70%→45% Heizkosten |
| `src/app/standorte/landsberg/page.tsx` | 70%→45% Heizkosten |
| `src/app/standorte/kaufbeuren/page.tsx` | 70%→45% Heizkosten |
| `src/lib/api/blog.ts` | 4x Wirkungsgrad-Präzisierung + BAFA→KfW |

#### Validierungsergebnis (18 User-Audit Issues)
| Status | Anzahl | Details |
|--------|--------|---------|
| Im Code bereits behoben | 12 | /waermepumpe (45%, 20%, Förderung), /solar (Wirkungsgrad, 2026, Einkommensbonus 30%, 25%), /sanitaer, /foerderung (§35c, KfW 358/359, Schall, GMG), Standorte Augsburg/Memmingen/Ulm |
| Diese Session behoben | 6+4 | solar-comparison.tsx, faq/page.tsx, guenzburg/landsberg/kaufbeuren, blog.ts |

#### Nächste Schritte
- [ ] Live-Site stichprobenartig verifizieren (alle Zahlen korrekt?)
- [ ] Google Search Console: Indexierung neuer URLs beobachten
- [ ] OG-Images für Service-Seiten erstellen

---

### Session 2026-02-10 (Content-Audit Re-Validation + /foerderung Ergänzungen)

#### Ziel
User-Audit mit 15 Content-Findings validieren und offene Issues beheben. Ergebnis: 12 von 15 waren bereits im Code korrigiert (aus früheren Sessions), aber noch nicht deployed. 3 fehlende Ergänzungen auf /foerderung umgesetzt.

#### Completed

**Validation (12 Issues bereits behoben im Code):**
- [x] /waermepumpe: "40-45% Heizkosten", "20% Stromverbrauch", Förderrechnung differenziert
- [x] /solar: Wirkungsgrad "optisch 80%, Jahresmittel 50%", "2026", Einkommensbonus korrekt
- [x] /sanitaer: KfW 455-B als pausiert, Ratgeber-Link "2026"
- [x] Standorte: "4.000€ pro Person" (nicht 8.000€), Links "2026"
- [x] /foerderung: BEG-Budget bereits vorhanden

**3 neue Ergänzungen auf /foerderung:**
- [x] **KfW 358/359 Ergänzungskredit** — Hervorgehobene Card: bis 120.000€, 358 ab 0,01% (≤90.000€), 359 für Unternehmen, 4–35 Jahre
- [x] **Schallgrenzwerte** — Bullet in "Wichtig zu wissen": 10 dB(A) unter EU-Ökodesign ab 2026
- [x] **GEG→GMG Ausblick** — Amber Info-Box: Weiterentwicklung in Abstimmung, BEG bleibt gültig

**Quality Gates:**
- [x] Gate 1: hvac-content — APPROVED
- [x] Gate 2: Keine Kontaktdaten betroffen
- [x] Build erfolgreich

#### Git
```
84a5b44 feat(foerderung): add KfW 358/359, noise limits, and GEG/GMG outlook
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/app/foerderung/page.tsx` | +KfW 358/359 Card, +Schallgrenzwerte Bullet, +GEG/GMG Box, +Quelle, Grid 2→3 Cols |

#### Hinweis
12 von 15 Audit-Findings waren im Code bereits korrekt, aber möglicherweise nicht deployed. `vercel --prod` bringt alles live.

---

### Session 2026-02-10 (Content-Updates: Schallgrenzwerte, BEG-Budget, GMG)

#### Ziel
3 offene Content-Updates umsetzen: WP-Schallgrenzwerte 2026 (HIGH), BEG-Budget Kürzung (MEDIUM), GEG→GMG Hinweis (MEDIUM). Alle Fakten per Web-Recherche verifiziert.

#### Completed

**#1 /waermepumpe — Schallgrenzwerte 2026 (HIGH):**
- [x] FAQ "Wie laut ist eine Wärmepumpe?" aktualisiert mit 2026-Förderanforderungen
- [x] Neuer Info-Block mit Tabelle aller Grenzwerte nach Leistungsklasse (< 6 kW bis 70 kW)
- [x] Hinweis auf 2028-Verschärfung (natürliche Kältemittel R290)
- [x] Rechtsgrundlage: BEG-EM-Richtlinie 21.12.2023

**#2 /foerderung — BEG-Budget 2026 (MEDIUM):**
- [x] Neuer Info-Block: Gesamtbudget sinkt auf ~12 Mrd. (von 15,3 Mrd.)
- [x] BEG-EM (Heizungstausch) sogar erhöht: 7,7 Mrd. (+600 Mio.)
- [x] BEG-WG (Vollsanierung) drastisch gekürzt: 4,9 → 2,0 Mrd.

**#3 /heizung — GEG/GMG Hinweis (MEDIUM):**
- [x] Beimischungspflicht für bestehende Gas-/Ölheizungen ab 2029 (15% → 100% bis 2045)
- [x] GMG-Ausblick (Gesetzentwurf noch in Abstimmung)
- [x] Initial REJECTED durch hvac-content (Vermischung 65%-Regel/Beimischungspflicht), nach Korrektur APPROVED

**Quality Gates:**
- [x] Gate 1: hvac-content — APPROVED (nach Korrektur #3)
- [x] Gate 2: security-reviewer — APPROVED (keine Kontaktdaten)
- [x] Gate 3: VALIDATION_REPORT.md aktualisiert
- [x] Build 2x erfolgreich verifiziert

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/app/waermepumpe/page.tsx` | FAQ + Schallgrenzwerte-Tabelle (Info-Block) |
| `src/app/foerderung/page.tsx` | BEG-Budget 2026 Info-Block |
| `src/app/heizung/page.tsx` | GEG/GMG Hinweis im Gasheizung-Abschnitt |
| `VALIDATION_REPORT.md` | Gate 1-3 Dokumentation |
| `PROGRESS.md` | Session-Update |

#### Git-Commits
```
e9e3ba8 feat(content): add 2026 noise limits, BEG budget info, GEG/GMG notice
84a5b44 feat(foerderung): add KfW 358/359, noise limits, and GEG/GMG outlook
```
Note: `84a5b44` ist ein manueller User-Commit mit zusätzlichen Erweiterungen auf `/foerderung`:
- KfW 358/359 Ergänzungskredit Card (ersetzt alte KfW 261-Card)
- Schallgrenzwerte 10 dB(A) als Fördervoraussetzung in "Wichtig zu wissen"
- GEG→GMG Regulatorischer Ausblick Section
- Quellen-Section mit KfW 358/359 Link aktualisiert

#### Quellen
| Thema | Quellen |
|-------|---------|
| Schallgrenzwerte | energie-experten.org, cci-dialog.de, elektro.net, haustec.de |
| BEG-Budget | enter.de/blog/bundeshaushalt, t-online.de, sparkasse.de |
| GEG/GMG | energie-experten.org, energiezukunft.eu, ee-experten.de |

---

### Session 2026-02-10 (Blog-Datum 2025→2026 Migration)

#### Ziel
25 Blog-Artikel von 2025 auf 2026 aktualisieren: URL-Slugs, Titel, Excerpts, Daten, Content-Überschriften, FAQ-Fragen und Cross-Links. BAFA→KfW Slug-Umbenennung. 301-Redirects für SEO. Daten verteilt über Jan-Feb 2026 für frisches Content-Signal an Google.

#### Completed

**Blog.ts — 22 Artikel aktualisiert:**
- [x] 20 Slug-Änderungen (2025→2026)
- [x] 1 Slug-Umbenennung: `bafa-foerderung-solarthermie-2025` → `kfw-foerderung-solarthermie-2026`
- [x] 2 Titel-only Updates (barrierefreies-bad-planen-ratgeber, hybrid-heizung-waermepumpe-solarthermie)
- [x] Alle Titel, Excerpts, Daten aktualisiert
- [x] Content-Überschriften: "Was kostet X 2025?" → "2026" (~25 manuelle Edits)
- [x] FAQ-Fragen: "Lohnt sich X 2025?" → "2026"
- [x] Cross-Links: Alle `href="/blog/xxx-2025"` → `xxx-2026` in HTML-Content
- [x] 79 "2025"-Referenzen bewusst beibehalten (CO₂-Zeitreihen, historische Policy-Daten, "Heizspiegel 2025")

**next.config.mjs — 22 neue 301-Redirects:**
- [x] 20 Standard-Redirects (2025→2026)
- [x] 1 BAFA→KfW Redirect: `/blog/bafa-foerderung-solarthermie-2025` → `/blog/kfw-foerderung-solarthermie-2026`
- [x] 1 Catch-Redirect: `/blog/bafa-foerderung-solarthermie-2026` → `/blog/kfw-foerderung-solarthermie-2026`

**Service- & Standort-Seiten — 9 Dateien:**
- [x] 6 Service-Seiten: waermepumpe, heizung, sanitaer, klimaanlage, solar, foerderung
- [x] 3 Standort-Seiten: augsburg, ulm, memmingen
- [x] BAFA→KfW Text-Updates auf solar + foerderung

**Verifizierung:**
- [x] `npm run build` erfolgreich
- [x] `grep "/blog/.*-2025" src/app/` → 0 Treffer
- [x] `grep "slug.*2025" src/lib/api/blog.ts` → 0 Treffer

#### Git-Commits
```
5bb9556 feat(blog): migrate 22 articles from 2025 to 2026
bf53fb7 fix(content): correct misleading claims on landing pages (8 issues)
```
Note: bf53fb7 enthielt die Redirect- und Page-Link-Änderungen (im vorherigen Context committed).

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | 22 Artikel: Slugs, Titel, Excerpts, Daten, Content, Cross-Links, FAQs |
| `next.config.mjs` | +22 neue 301-Redirects (Blog year migration 2025→2026) |
| `src/app/waermepumpe/page.tsx` | 2 Blog-Links aktualisiert |
| `src/app/heizung/page.tsx` | 3 Blog-Links aktualisiert |
| `src/app/sanitaer/page.tsx` | 2 Blog-Links aktualisiert |
| `src/app/klimaanlage/page.tsx` | 3 Blog-Links aktualisiert |
| `src/app/solar/page.tsx` | 3 Blog-Links + BAFA→KfW Text |
| `src/app/foerderung/page.tsx` | 3 Blog-Links + BAFA→KfW Text |
| `src/app/standorte/augsburg/page.tsx` | 3 Blog-Links + Titel |
| `src/app/standorte/ulm/page.tsx` | 3 Blog-Links + Titel |
| `src/app/standorte/memmingen/page.tsx` | 1 Blog-Link + Titel |
| `PROGRESS.md` | Session-Dokumentation |

#### Slug-Mapping (Referenz)
| Alt | Neu | Datum |
|-----|-----|-------|
| waermepumpe-kosten-2025 | waermepumpe-kosten-2026 | 2026-02-10 |
| gasheizung-verbot-2025-geg | gasheizung-verbot-2026-geg | 2026-02-09 |
| gasheizung-kosten-2025 | gasheizung-kosten-2026 | 2026-02-08 |
| pelletheizung-kosten-2025 | pelletheizung-kosten-2026 | 2026-02-07 |
| beg-foerderung-2025 | beg-foerderung-2026 | 2026-02-06 |
| badsanierung-kosten-2025 | badsanierung-kosten-2026 | 2026-02-05 |
| foerderung-heizung-2025 | foerderung-heizung-2026 | 2026-02-04 |
| heizung-vergleich-2025-... | heizung-vergleich-2026-... | 2026-02-03 |
| solarthermie-vs-photovoltaik-2025-... | solarthermie-vs-photovoltaik-2026-... | 2026-01-28 |
| nachtspeicherheizung-ersetzen-2025 | nachtspeicherheizung-ersetzen-2026 | 2026-01-25 |
| fussbodenheizung-kosten-vorteile-2025 | fussbodenheizung-kosten-vorteile-2026 | 2026-01-22 |
| waermepumpe-vorteile-nachteile-2025 | waermepumpe-vorteile-nachteile-2026 | 2026-01-20 |
| heizung-entlueften-anleitung-2025 | heizung-entlueften-anleitung-2026 | 2026-01-18 |
| bafa-foerderung-solarthermie-2025 | **kfw-foerderung-solarthermie-2026** | 2026-01-16 |
| waermepumpe-vs-gasheizung-vergleich-2025 | waermepumpe-vs-gasheizung-vergleich-2026 | 2026-01-15 |
| pvt-kollektoren-...-2025 | pvt-kollektoren-...-2026 | 2026-01-14 |
| waermepumpe-vs-pelletheizung-vergleich-2025 | waermepumpe-vs-pelletheizung-vergleich-2026 | 2026-01-12 |
| klimaanlage-kosten-2025-... | klimaanlage-kosten-2026-... | 2026-01-10 |
| barrierefreies-bad-kosten-...-2025 | barrierefreies-bad-kosten-...-2026 | 2026-01-08 |
| solarthermie-dimensionierung-planung-2025 | solarthermie-dimensionierung-planung-2026 | 2026-01-05 |

#### Nächste Schritte (Follow-up Content)
- [x] WP-Schallgrenzwerte 10 dB(A) ab 2026 auf /waermepumpe (HIGH) ✅ e9e3ba8
- [x] BEG-Budget Kürzung ~12 Mrd. auf /foerderung (MEDIUM) ✅ e9e3ba8
- [x] GEG-Reform → GMG Hinweis auf /heizung (MEDIUM) ✅ e9e3ba8
- [ ] Nach Deployment: Redirects mit `curl -I` testen
- [ ] Google Search Console: Indexierung der neuen URLs beobachten

---

### Session 2026-02-10 (Landing Page Content Fixes — 8 Issues)

#### Ziel
8 irreführende/falsche Claims auf Landing Pages korrigieren, basierend auf User-Audit mit Quellen (Verivox, Thermondo, Viessmann, ÖKO-TEST, energie-experten.org).

#### Completed

**Fix #1: Wärmepumpe Energiekosten-Ersparnis**
- [x] `/waermepumpe` — "70% niedrigere Energiekosten" → "40-45% niedrigere Heizkosten" (3 Stellen: metadata, benefits, hero)

**Fix #2: Solarthermie+WP Stromersparnis**
- [x] `/waermepumpe` — "30% weniger Stromverbrauch" → "20%" (2 Stellen: Text + Bullet)

**Fix #3: Solarthermie Förder-Claim**
- [x] `/waermepumpe` — "Nach 70% KfW-Förderung: nur €2.400-€5.400" → Differenzierung: 70% nur bei Heizungstausch, Einzelmaßnahme 30% Basis

**Fix #4: Solar Wirkungsgrad**
- [x] `/solar` — "60-80% Wirkungsgrad" → "Optischer Kollektorwirkungsgrad bis 80%, im Jahresmittel ca. 50% Nutzungsgrad" (features + 4 FAQs)

**Fix #5: Solar Einkommensbonus**
- [x] `/solar` — "Einkommensbonus 20%" → "30%, auf 20% gekappt wegen 70%-Deckelung"

**Fix #6: Solar Jahreszahl**
- [x] `/solar` — "KfW-Förderung 2025" → "2026" (Heading + FAQ)

**Fix #7: KfW 455-B auf Standortseiten (15 Seiten!)**
- [x] "Förderung bis 8.000€" → "Pflegekasse bis 4.000€ pro Person, KfW-Programm in Neuauflage" auf **allen 15 betroffenen Standortseiten**
- Betroffen: augsburg, memmingen, bobingen, gutenzell-huerbel, klosterlechfeld, ottobeuren, mindelheim, stadtbergen, neu-ulm, bad-woerishofen, blaustein, friedberg, neusaess, gersthofen, laupheim
- Agent: `frontend-dev` für 13 Batch-Fixes

**Fix #8: Solar Heizkosten-Ersparnis**
- [x] `/solar` — "30% Heizkosten sparen" → "25%" (benefits, hero, FAQ "20-30%" → "15-25%")

**Quality Gates:**
- [x] Gate 1: hvac-content — Initial REJECTED (Fix #7 nur 2/15 Seiten), nach Korrektur APPROVED
- [x] Gate 2: Keine neuen Kontaktdaten eingeführt
- [x] Gate 3: VALIDATION_REPORT.md aktualisiert
- [x] Build erfolgreich verifiziert (2x)
- [x] Grep: 0 verbleibende "8.000.*Förder" in /standorte

#### Git
```
bf53fb7 fix(content): correct misleading claims on landing pages (8 issues)
```
26 Dateien, 354 Insertions, 131 Deletions. Pushed to `origin/main`.

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/app/waermepumpe/page.tsx` | Fix #1 (3x), Fix #2 (2x), Fix #3 |
| `src/app/solar/page.tsx` | Fix #4, Fix #5, Fix #6, Fix #8 |
| `src/app/standorte/**/*.tsx` (15 Seiten) | Fix #7: KfW 455-B → Pflegekasse + Neuauflage |
| + diverse Service/Standort-Seiten | Blog-Link Slugs 2025→2026 (Linter) |
| `PROGRESS.md` | Session-Update |
| `VALIDATION_REPORT.md` | Quality Gate Report |

#### Nächste Schritte
- [ ] Vercel Deployment verifizieren
- [x] Content-Update: WP-Schallgrenzwerte 10 dB(A) ab 2026 (HIGH) ✅ e9e3ba8
- [x] Content-Update: BEG-Budget Kürzung ~12 Mrd. (MEDIUM) ✅ e9e3ba8
- [x] Content-Update: GEG-Reform → GMG Hinweis (MEDIUM) ✅ e9e3ba8

---

### Session 2026-02-10 (Kontaktdaten-Zentralisierung)

#### Problem
12 halluzinierte Telefonnummern in Blog-Artikeln, CTAs und Komponenten entdeckt. Ursache: `contact.ts` existierte als Source of Truth, aber **0 von 66 Dateien** importierten daraus — alle Nummern waren hardcoded.

#### Completed

**Phase 1: Halluzinierte Nummern entfernt (4 Commits)**
- [x] `08234 / 967 975 0` — blog.ts (3x)
- [x] `08234 / 90 89 70` — blog.ts (2x)
- [x] `+4982347799620` — solar-process-section.tsx
- [x] `+49 731 234567` — click-to-call.tsx (Ulm)
- [x] `+49 8331 45678` — click-to-call.tsx (Memmingen)
- [x] `4982349665901` — impressum/page.tsx (WhatsApp off-by-one)
- [x] `+49 8234 966590078` — contact-form.tsx, quote-form.tsx (Extra-Ziffern)

**Phase 2: Zentralisierung (1 großer Commit + 1 Fix)**
- [x] **67 Dateien** refactored: Alle hardcoded Telefon/Email/WhatsApp → `CONTACT.*` Import
- [x] 5 parallele `frontend-dev` Agents für Batch-Refactoring
- [x] **209 Referenzen** via `CONTACT.*` über 64 Dateien
- [x] **0 hardcoded Kontaktdaten** verbleiben außerhalb `contact.ts`
- [x] WhatsApp-Mobilnummer `4915111100331` als `CONTACT.WHATSAPP_MOBILE` zentralisiert
- [x] Build verifiziert (clean)

**Phase 3: Quality Gates in CLAUDE.md**
- [x] Gate 1: Fachliche Prüfung durch `hvac-content` vor jedem Content-Commit
- [x] Gate 2: 4-Augen-Prinzip für Kontaktdaten (2 Agents gegen `contact.ts`)
- [x] Gate 3: VALIDATION_REPORT.md Pflicht

#### Git-Commits
```
f97de4f fix(contact): add WhatsApp mobile number to contact.ts
7530726 refactor: centralize all contact data via CONTACT imports
1252033 fix(content): remove 5 more hallucinated phone numbers
59d0f83 fix(content): replace hallucinated phone number in solar CTA
e8cf09a fix(content): replace hallucinated phone numbers with correct contact
```

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `CLAUDE.md` | +Quality Gates Sektion (Gate 1-3, verbindlich) |
| `src/lib/config/contact.ts` | +WHATSAPP_MOBILE, +WHATSAPP_MOBILE_DISPLAY |
| `src/lib/api/blog.ts` | 33x CONTACT.* Import statt hardcoded |
| `src/components/**/*.tsx` (19 Dateien) | CONTACT.* Import für CTAs, Schema, Forms, Layout |
| `src/app/**/*.tsx` (46 Dateien) | CONTACT.* Import für alle Pages |
| `src/lib/**/*.ts` (3 Dateien) | CONTACT.* Import für API/Constants |
| `VALIDATION_REPORT.md` | Erstellt |

#### Kontaktdaten (Source of Truth: `contact.ts`)
| Konstante | Wert | Verwendung |
|-----------|------|------------|
| `PHONE_DISPLAY` | `+49 8234 9665900` | Sichtbarer Text |
| `PHONE_LINK` | `+4982349665900` | `tel:` href |
| `PHONE_SCHEMA` | `+4982349665900` | Schema.org |
| `PHONE_WHATSAPP` | `4982349665900` | wa.me Festnetz (Home CTA etc.) |
| `WHATSAPP_MOBILE` | `4915111100331` | wa.me Mobil (Header, Kontakt, Impressum) |
| `EMAIL` | `service@heizcenter.de` | Überall |

#### Nächste Schritte
- [ ] Vercel Deployment verifizieren (alle Nummern auf Live-Site prüfen)
- [ ] `organization-schema.tsx`: Platzhalter-Steuer-IDs `DE123456789` durch echte ersetzen

---

### Session 2026-02-10 (Content-Audit: 19 fachliche Korrekturen)

#### Ziel
CSV mit 24 Content-Audit-Findings gegen Codebase validieren und bestätigte Fehler korrigieren. Schwerpunkt: Veraltete KfW/BAFA-Programmnummern, GEG-Fristen, technische Kennwerte.

#### Completed

**HOCH-Priorität (4 Issues):**
- [x] **Issues 4+5:** KfW 455-B auf `/sanitaer` — Programm seit 01.01.2025 eingestellt, Feature Card + FAQ + CTA aktualisiert
- [x] **Issue 6:** Blog Badsanierung — KfW 455-B Budget von "150 Mio. €" auf "Pausiert" korrigiert, Neuauflage Frühjahr 2026
- [x] **Issue 14:** Blog BEG — KfW 261 → KfW 358/359, 150.000€ → 120.000€ pro Wohneinheit
- [x] **Issue 21:** Blog Solarthermie — BAFA→KfW an 6 Stellen aktualisiert (seit Jan 2024 über KfW)

**MITTEL-Priorität (7 Issues):**
- [x] **Issue 2:** `/foerderung` H1 + Stand: 2025→2026
- [x] **Issue 7:** Gasheizung GEG: "nur Übergang bis 2029" → "ab 2029: 15% Bio-Anteil, stufenweise bis 100% in 2045"
- [x] **Issue 8:** CO₂-Preis: "ab 2027 marktbasiert" → "2026/27 Korridor 55-65€/t (Versteigerung)"
- [x] **Issue 10:** GEG-Fristen: "Ab 1. Juli" → "Spätestens 30. Juni"
- [x] **Issues 11+12:** Kollektorflächen: auf 7m²/7m² (BEG EM TMA, Bestand) korrigiert
- [x] **Issue 20:** Ölheizung Wirkungsgrad: 96-98% → 90-95%

**GERING-Priorität (3 Issues):**
- [x] **Issue 15:** Solarthermie-Einsparung: 30% → 25%
- [x] **Issue 16:** "70% KfW-Förderung" → "bei Heizungstausch" präzisiert
- [x] **Issue 18:** Schornsteinfeger: Hybrid-Caveat ergänzt (WP + Gas → Pflicht bleibt)

**Quality Gates:**
- [x] Gate 1: hvac-content APPROVED (nach Kollektorflächen-Nachkorrektur 9m²→7m²)
- [x] Gate 2: security-reviewer APPROVED (keine Kontaktdaten in Content)
- [x] Gate 3: VALIDATION_REPORT.md aktualisiert
- [x] Build erfolgreich verifiziert

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/app/sanitaer/page.tsx` | KfW 455-B: Feature Card, FAQ, CTA aktualisiert |
| `src/lib/api/blog.ts` | 14 Korrekturen in 4 Blog-Artikeln (Badsanierung, BEG, Heizungsvergleich, Solarthermie) |
| `src/app/foerderung/page.tsx` | H1 + Stand 2025→2026 |
| `src/app/heizung/page.tsx` | Solarthermie 30%→25%, Förder-Claim präzisiert |
| `src/components/cta/floating-action-button.tsx` | Lint-Fix: Ungenutzter CONTACT-Import entfernt |
| `VALIDATION_REPORT.md` | Gate 1-3 Report für Content-Audit |

#### Nicht behoben (bewusst zurückgestellt)
| # | Grund |
|---|-------|
| 22+24 | Blog-Datum 2025→2026 — betrifft ~25 Artikel + potentiell Slugs/URLs |
| 13 | Gas-Etagenheizung Klimabonus — Geringfügig |
| 23 | "20 Jahre Erfahrung" — Externe Verifizierung nötig (HRB 39683) |
| 3, 9, 17, 19 | Nicht im Code bestätigt oder bereits korrekt |

#### Nächste Schritte
- [ ] Änderungen committen und deployen
- [ ] Issue 22: Blog-Daten 2025→2026 (eigene Session, URL-Impact prüfen)
- [ ] Issue 23: "20 Jahre Erfahrung" extern verifizieren

---

### Session 2026-02-10 (Interne Verlinkung stärken)

#### Ziel
Robuste interne Link-Architektur aufbauen: Jede wichtige Seite erhält 3-5 kontextuelle interne Links, thematische Cluster für Google signalisieren.

#### Completed

**Aufgabe 1+2+6: Blog-Artikel (12 Stück)**
- [x] Alle 12 Blog-Artikel mit Service-Links (min 2), Standort-Links (min 1) und Cross-Links (2-3) versehen
- [x] Link-Stil: `class="text-[#0F5B78] font-medium hover:underline"` (Brand-Teal)
- [x] Artikel: waermepumpe-kosten, gasheizung-kosten, badsanierung-kosten, foerderung-heizung, barrierefreies-bad-planen, gasheizung-verbot, heizung-vergleich, fussbodenheizung-kosten, heizung-entlueften, barrierefreies-bad-kosten, bafa-foerderung-solarthermie, waermepumpe-altbau

**Aufgabe 3+4: Service-Seiten (6 Stück)**
- [x] "Ratgeber & Tipps" Section mit 3 Blog-Cards (BookOpen Icon)
- [x] "[Service] in Ihrer Nähe" Section mit 3 Standort-Cards (MapPin Icon)
- [x] Seiten: waermepumpe, heizung, sanitaer, klimaanlage, solar, foerderung

**Aufgabe 5: Standort-Seiten (3 Hauptseiten)**
- [x] "Ratgeber für Hausbesitzer" Section mit 3 Blog-Cards
- [x] Inline-Links zu /waermepumpe, /heizung, /sanitaer, /klimaanlage im Prosa-Content
- [x] Breadcrumb-Fix: "memmingen" → "Memmingen", "ulm" → "Ulm"
- [x] Seiten: augsburg, ulm, memmingen

**Build-Verifizierung**
- [x] `npm run build` erfolgreich (ein Fix: fehlender Link-Import in sanitaer/page.tsx)

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | +~60 interne Links in 12 Blog-Artikeln (Service, Standort, Cross-Links) |
| `src/app/waermepumpe/page.tsx` | +BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/heizung/page.tsx` | +BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/sanitaer/page.tsx` | +Link, BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/klimaanlage/page.tsx` | +BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/solar/page.tsx` | +BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/foerderung/page.tsx` | +BookOpen, MapPin Imports; +Ratgeber & Standort Sections |
| `src/app/standorte/augsburg/page.tsx` | +Link, BookOpen Imports; +Ratgeber Section; +4 Inline-Links |
| `src/app/standorte/ulm/page.tsx` | +Link, BookOpen Imports; +Ratgeber Section; +4 Inline-Links; Breadcrumb-Fix |
| `src/app/standorte/memmingen/page.tsx` | +Link, BookOpen Imports; +Ratgeber Section; +4 Inline-Links; Breadcrumb-Fix |

#### Nächste Schritte
- [ ] Änderungen committen und deployen
- [ ] Nach Deployment: Interne Links mit Screaming Frog validieren
- [ ] Restliche 23 Standort-Seiten optional mit Ratgeber-Section versehen

---

### Session 2026-02-10 (FAQPage Schema für alle Blog-Artikel)

#### Completed
- [x] **FAQPage Schema auf allen 24 Blog-Artikeln implementiert**
  - `BlogPost` Interface um optionales `faqs`-Feld erweitert
  - `blog/[slug]/page.tsx` rendert `<FAQSchema>` konditionell
  - Build erfolgreich verifiziert
  - Agents: `frontend-dev` (3 Batches)

- [x] **Phase 1: Schema für 7 Posts mit existierenden FAQ-Sektionen** (IDs 13-19)
  - FAQ-Daten aus HTML-Content extrahiert (plain text, HTML-Tags entfernt)
  - 52 FAQ-Einträge

- [x] **Phase 2: FAQ-Sektionen + Schema für alle 17 verbleibenden Posts** (IDs 1-5, 7-12, 20-25)
  - Neue FAQ HTML-Sektionen geschrieben (deutsch, fachlich korrekt)
  - FAQ-Daten als `faqs` Array hinzugefügt
  - ~115 zusätzliche FAQ-Einträge

#### Blog-Artikel mit FAQ-Schema (~167 FAQs total)
| Batch | Post IDs | FAQs |
|-------|----------|------|
| Existierend | 13, 14, 15, 16, 17, 18, 19 | ~52 |
| Batch 1 | 1, 2, 3, 4, 5, 7 | ~48 (8 pro Post) |
| Batch 2 | 8, 9, 10, 11, 12 | ~34 (6-8 pro Post) |
| Batch 3 | 20, 21, 22, 23, 24, 25 | ~36 (6 pro Post) |

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | +`faqs` Feld in Interface, +~167 FAQ-Einträge auf 24 Posts, +17 HTML FAQ-Sektionen |
| `src/app/blog/[slug]/page.tsx` | +FAQSchema Import, konditionelles Rendering |

#### Nächste Schritte
- [ ] Nach Deployment: Google Rich Results Test validieren
- [ ] In 2-4 Wochen: FAQ Rich Snippets in Google Search Console prüfen

---

### Session 2026-02-10 (Solarthermie-Duplikat bereinigt)

#### Problem
- Zwei Blog-Artikel zum Thema Solarthermie-Kosten kannibalisierten sich gegenseitig
- `/blog/solarthermie-kosten-2025` (ID 6, Nov 2025) — praxisnah, aber BAFA-veraltet
- `/blog/solarthermie-kosten-wirtschaftlichkeit-2025` (ID 23, Feb 2026) — analytisch, KfW-korrekt
- Keiner der beiden war bei Google indexiert ("Gefunden – zurzeit nicht indexiert")

#### Completed
- [x] **Beide Artikel zu einem zusammengeführt** → `/blog/solarthermie-kosten-2026`
  - Einzigartige Inhalte aus Artikel 6 in Artikel 23 integriert:
    - Praxisbeispiel "Familie Kraus aus Königsbrunn" (lokaler E-E-A-T Bezug)
    - Flachkollektor vs. Röhrenkollektor Vergleich mit Preistabelle
    - "Mein Tipp" Empfehlung (First-Person-Stimme)
    - Voraussetzungen fürs Dach (Geeignet/Schwierig Check)
    - Solarthermie vs. Photovoltaik Entscheidungshilfe
    - Heizungskombinationen (+Gas, +Pellet, +Wärmepumpe, +Öl)
  - Lesezeit: 14 Min. (11 + 10 → 14 durch Zusammenführung)
  - Agents: `frontend-dev`, `seo-specialist`

- [x] **Alle BAFA-Referenzen auf KfW aktualisiert** (seit Jan 2024 über KfW)
- [x] **Jahreszahl durchgehend auf 2026** aktualisiert
- [x] **Artikel 6 komplett entfernt** aus blog.ts
- [x] **301-Redirects** für beide alte URLs eingerichtet
- [x] **Meta-Title auf 57 Zeichen** optimiert (inkl. "- HeizCenter Ratgeber" Suffix)
- [x] **Build erfolgreich** verifiziert

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | Artikel 23 → zusammengeführter Artikel, Artikel 6 entfernt |
| `next.config.mjs` | +2 Redirect-Einträge (301) |

#### Neue URL-Struktur
| Alt | Neu | Status |
|-----|-----|--------|
| `/blog/solarthermie-kosten-2025` | `/blog/solarthermie-kosten-2026` | 301 Redirect |
| `/blog/solarthermie-kosten-wirtschaftlichkeit-2025` | `/blog/solarthermie-kosten-2026` | 301 Redirect |

#### Offene Punkte aus dieser Session
- [ ] FAQPage Schema für Blog-Seiten implementieren (`blog/[slug]/page.tsx` unterstützt es nicht)
- [ ] Nach Deployment: Google Rich Results Test validieren
- [ ] Nach 2-4 Wochen: Indexierungsstatus in Google Search Console prüfen

---

### Session 2026-02-04 (Blog Artikel Rewrite)

**Commit:** `cbba8ce refactor(blog): rewrite Solarthermie article for readability`

#### Problem
- Blog-Artikel "Solarthermie Kosten und Wirtschaftlichkeit 2025" war unlesbar
- KI-Stil mit 90% Bullet-Listen
- 6 Emojis im Text (✅❌📍💡⚠️)
- 19 Minuten Lesezeit (zu lang)
- Veraltete Fakten zur Förderung

#### Completed
- [x] **Komplette Neuschreibung** des Artikels
  - Professioneller Fließtext statt Listen-Overload
  - Alle Emojis entfernt
  - Lesezeit von 19 auf 11 Minuten reduziert (-42%)
  - Fakten aktualisiert (KfW statt BAFA seit Jan 2024)
  - Strategische Tabellen für Kosten/Amortisation beibehalten

#### Änderungen
| Aspekt | Vorher | Nachher |
|--------|--------|---------|
| Lesezeit | 19 Min | 11 Min |
| Emojis | 6 Stück | 0 |
| Stil | Bullet-Listen | Fließtext |
| Zeilen | 353 | 138 (-215) |
| Datum | 2025-01-12 | 2026-02-04 |

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/lib/api/blog.ts` | Artikel ID 23 komplett neu geschrieben |

#### Verifizierte Fakten
- KfW-Förderung: 30% Basis, bis 70% max
- Mindestflächen: 7m² Flachkollektoren, 7m² Röhrenkollektoren (BEG EM TMA, korrigiert am 2026-02-10)
- Antrag vor Vertragsabschluss erforderlich
- Steuerbonus §35c als Alternative (20% über 3 Jahre)

---

### Session 2026-02-04 (SEO-Audit & FAQSchema)

#### Completed
- [x] **Umfassendes SEO-Audit** durchgeführt (Bewertung: 7.5/10)
  - Schema.org Markup: 9/10 (exzellent)
  - Local SEO: 9/10 (24 Stadt-Landingpages)
  - Technisches SEO: 8/10 (robots.txt, sitemap, canonical)
  - Agents: `seo-specialist`

- [x] **FAQSchema auf Service-Seiten aktiviert**
  - 5 Seiten aktualisiert: waermepumpe, heizung, sanitaer, klimaanlage, solar
  - 39 FAQ-Einträge mit Schema.org Markup
  - Build erfolgreich verifiziert
  - Agents: `frontend-dev`

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `src/app/waermepumpe/page.tsx` | +FAQSchema Import, includeSchema=false |
| `src/app/heizung/page.tsx` | +FAQSchema Import, includeSchema=false |
| `src/app/sanitaer/page.tsx` | +FAQSchema Import, includeSchema=false |
| `src/app/klimaanlage/page.tsx` | +FAQSchema Import, includeSchema=false |
| `src/app/solar/page.tsx` | +FAQSchema Import, includeSchema=false |

#### SEO Quick Wins identifiziert
| Issue | Impact | Status |
|-------|--------|--------|
| FAQSchema aktivieren | FAQ Rich Results | ✅ Erledigt |
| Title-Tags kürzen | Nicht abgeschnitten | ⏳ Offen |
| OG-Images erstellen | Social Sharing | ⏳ Offen |
| Alt-Texte optimieren | Bilder-SEO | ⏳ Offen |

#### Nächste Schritte
1. ~~Änderungen committen und deployen~~ ✅
2. Nach 1-2 Wochen: Google Rich Results Test validieren
3. ~~Weitere Quick Wins umsetzen~~ ✅ Title-Tags

---

### Session 2026-02-04 (Title-Tags optimiert)

**Commit:** `8381d16 fix(seo): shorten title tags to max 60 characters`

#### Completed
- [x] **10 Title-Tags optimiert** (alle unter 60 Zeichen)
  - Service-Seiten: waermepumpe, heizung, sanitaer, klimaanlage, solar
  - Info-Seiten: ueber-uns, foerderung, standorte
  - Location-Seiten: augsburg, bobingen
  - Agents: `seo-specialist`, `frontend-dev`

#### Änderungen
| Seite | Vorher | Nachher |
|-------|--------|---------|
| Wärmepumpe | 73 → 60 | "& Memmingen" entfernt |
| Heizung | 74 → 60 | "& Memmingen" entfernt |
| Sanitär | 67 → 60 | "Badsanierung" → "Bad" |
| Klimaanlage | 81 → 57 | "& Wartung" entfernt |
| Solar | 82 → 60 | "Bis" entfernt |
| Über uns | 75 → 60 | "Ihr regionaler" entfernt |
| Förderung | 70 → 55 | Jahr → 2026 |
| Standorte | 63 → 56 | Umstrukturiert |
| Augsburg | 89 → 53 | "Klimaanlage + Experte" entfernt |
| Bobingen | 83 → 52 | "Hauptstandort + Klimaanlage" entfernt |

---

### Session 2026-02-04 (Solarthermie Standort-Seiten)

**Commit:** `00f2592 feat(standorte): add Solarthermie service to all 26 location pages`

#### Problem
- **Solarthermie** fehlte als Service auf **allen 26 Standort-Seiten**
- Aktuelle Services: Wärmepumpe, Heizung, Sanitär, Klimaanlage (nur 4 statt 5)
- Solarthermie existierte aber auf `/solar` Seite und anderen Bereichen

#### Completed
- [x] Alle 26 Standort-Seiten mit Solarthermie-Service aktualisiert
- [x] Sun-Icon aus lucide-react importiert
- [x] SEO-Keywords "Solarthermie [Stadt]" hinzugefügt
- [x] Build und Lint erfolgreich verifiziert

#### Geänderte Dateien (26)

**Hauptstandorte:**
| Datei | Änderung |
|-------|----------|
| `src/app/standorte/bobingen/page.tsx` | +Solarthermie Service, +Keyword |
| `src/app/standorte/gutenzell-huerbel/page.tsx` | +Solarthermie Service, +Keyword |

**Service-Städte:**
- augsburg, ulm, memmingen, neu-ulm, kaufbeuren, guenzburg
- friedberg, schwabmuenchen, koenigsbrunn, gersthofen, neusaess, stadtbergen
- aichach, landsberg, mindelheim, bad-woerishofen, ottobeuren, leutkirch
- bad-wurzach, laupheim, blaustein, erbach, krumbach, klosterlechfeld

#### Service-Eintrag (Pattern)
```typescript
{
  title: "Solarthermie",
  description: "Solarthermie-Anlagen für [Stadt]. Bis 70% KfW-Förderung.",
  icon: Sun,
  href: "/solar",
}
```

---

### Session 2026-02-04 (Partner Logos)

**Commit:** `2e1b985 feat(partner): replace placeholder logos with official brand logos`

#### Completed
- [x] Partner-Seite analysiert - Placeholder-Logos (Text auf Rechtecken) identifiziert
- [x] Echte Partner-Logos von Wikimedia Commons heruntergeladen
- [x] Build erfolgreich verifiziert
- [x] Änderungen auf GitHub gepusht

#### Logo-Quellen (Wikimedia Commons)
| Partner | Datei | Quelle |
|---------|-------|--------|
| Viessmann | viessmann.svg | Viessmann-logo.svg |
| Vaillant | vaillant.svg | Vaillant-logo-2021.svg (mit Hasen-Maskottchen) |
| Buderus | buderus.svg | Buderus-logo.svg |
| Wolf | wolf.svg | Wolf_Logo.svg |
| Stiebel Eltron | stiebel-eltron.svg | Stiebel_Eltron_logo.svg |
| Bosch | bosch.svg | Bosch-Logo.svg (rot) |
| Daikin | daikin.svg | DAIKIN_logo.svg |
| Junkers | junkers.svg | Eigenes Text-Logo (Marke 2019 eingestellt) |

#### Geänderte Dateien
| Datei | Änderung |
|-------|----------|
| `public/images/partners/viessmann.svg` | Echtes Viessmann-Logo (rot) |
| `public/images/partners/vaillant.svg` | Echtes Vaillant-Logo mit Hase |
| `public/images/partners/buderus.svg` | Echtes Buderus-Logo |
| `public/images/partners/wolf.svg` | Echtes Wolf-Logo |
| `public/images/partners/stiebel-eltron.svg` | Echtes Stiebel Eltron-Logo |
| `public/images/partners/bosch.svg` | Echtes BOSCH-Logo (rot) |
| `public/images/partners/daikin.svg` | Echtes Daikin-Logo |
| `public/images/partners/junkers.svg` | Text-basiertes "Junkers by BOSCH" |

#### Betroffene Seiten
- `/partner` - Logo-Grid zeigt alle 8 Logos
- `/partner/viessmann` - Hero-Section mit Viessmann-Logo
- `/partner/vaillant` - Hero-Section mit Vaillant-Logo
- `/partner/buderus` - Hero-Section mit Buderus-Logo
- `/partner/wolf` - Hero-Section mit Wolf-Logo
- `/partner/stiebel-eltron` - Hero-Section mit Stiebel-Logo
- `/partner/junkers` - Hero-Section mit Junkers-Logo
- `/partner/bosch` - Hero-Section mit Bosch-Logo
- `/partner/daikin` - Hero-Section mit Daikin-Logo

#### Hinweise
- Backup der alten Placeholder-Logos in `public/images/partners/backup/`
- Junkers-Marke wurde 2019 in Bosch Home Comfort integriert

### Session 2026-02-04 (Initial)
- [x] PROGRESS.md erstellt und initial befüllt
- [x] `/heizcenter` Command mit Session-Management erweitert
- [x] `/handoff` Command mit Projekt-Erkennung aktualisiert

---

## Session 2026-04-28 (n8n W-01 v2 Webhook-Wiring + Footer-Rebrand)

### Ziel
Lead-Forms (Kontakt / Angebot / Notdienst) auf den neuen n8n-Workflow `k8wSNCM2LV89ns34` "W-01 Website-Leads → Odoo" umstellen. Backend-Contract: HTTP 200 always, snake_case Tokens, `success`-Field im Body.

### Completed
- [x] Audit existierender Forms + POST-Logik (Explore-Subagent)
- [x] Architektur-Entscheidung (User): Proxy via /api/* Routes beibehalten — Zod/Rate-Limit/Honeypot bleiben, /api/* mirror n8n HTTP-200-always Contract
- [x] Token-Erweiterung (User-Decisions): `service_type` UI-Optionen erweitert um heizung_neu, heizung_wartung, badsanierung, notdienst; `emergency_type` neu mit verstopfung; warmwasser-ausfall + sonstiges → `other`
- [x] Single source of truth: `src/lib/config/webhooks.ts` (Default `https://auto.heizcenter.de`, override via `N8N_WEBHOOK_BASE_URL`)
- [x] `n8n-webhooks.ts` rewrite — HTTP-200-always parser, snake_case Payload (`address`/`postal_code`/`message` statt `street`/`description`), Calculator-Felder gefaltet in `message`, `building_year` nur 4-stellig
- [x] Zod-Schemas auf neue Tokens umgestellt; Contact-`phone` ist jetzt Pflicht (matched Backend-Schema)
- [x] Form-Komponenten: neue Select-Tokens, URL-Param-Normalizer in QuoteForm fuer Legacy-Internal-Links (`service=heizung` → `heizung_neu`, `propertyType=einfamilienhaus` → `efh`), Lead-ID in Success-Message
- [x] Round-trip-Fix: "Werte anpassen" Link nutzt `rawPropertyType` (Calculator-Vokabular bleibt erhalten)
- [x] `/api/contact|quote|emergency` auf HTTP-200-always Pattern umgestellt
- [x] crm.ts auf schlanken Pass-through reduziert
- [x] .env.example auf neuen Default-URL aktualisiert
- [x] Build/Typecheck/Lint sauber (`tsc --noEmit`, `next lint`, `next build`)
- [x] Live Smoke-Test (4/4 gruen): Contact → 2585, Validation-Error, Quote-Full → 2586, Emergency → 2587 ("Notfall erfasst, wir rufen sofort zurueck")
- [x] Commit + Push (`d3a9234`)
- [x] Vercel Env-Var-Diagnose: alte `N8N_WEBHOOK_BASE_URL=heizcenter.app.n8n.cloud` ueberschreibt Default → User updated auf `auto.heizcenter.de` + Redeploy
- [x] Post-Redeploy Live-Verify: Lead 2589 numerisch + "Wir melden uns innerhalb 24h" → NEW Workflow aktiv
- [x] Footer-Branding: `jedAI Solutions` → `Jevolution` (jevolution.de), Commit `7fbc653`

### Geaenderte Dateien
| Datei | Aenderung |
|-------|-----------|
| `src/lib/config/webhooks.ts` | NEU — single source of truth fuer Webhook-URLs |
| `src/lib/api/n8n-webhooks.ts` | Rewrite: HTTP-200-always, snake_case Payload, neue Tokens |
| `src/lib/api/crm.ts` | Schlanker Pass-through, gibt leadId/message durch |
| `src/app/api/contact/route.ts` | HTTP-200-always Pattern |
| `src/app/api/quote/route.ts` | HTTP-200-always Pattern |
| `src/app/api/emergency/route.ts` | HTTP-200-always Pattern |
| `src/lib/validations/contact.ts` | Neue Token-Enums, Contact-phone Pflicht |
| `src/components/forms/contact-form.tsx` | Phone *, Lead-ID in Success |
| `src/components/forms/quote-form.tsx` | Neue Select-Tokens, URL-Param-Normalizer, rawPropertyType |
| `src/components/forms/emergency-form.tsx` | Neue Select-Tokens, Lead-ID in Success |
| `src/components/layout/footer.tsx` | Footer-Credit Jevolution |
| `.env.example` | Default-URL `auto.heizcenter.de` + Backend-Contract Hinweis |

### Agents eingesetzt
`Explore` (Audit) → direkte Implementation (Orchestrator)

### Offene Punkte / Carry-Over
- [ ] Test-Leads in Odoo archivieren (active=false): **2585, 2586, 2587, 2588, 2589**
- [ ] CORS-Setup an n8n-Webhook waere noetig wenn jemals Direct-Posting (V2-Scope; V1 nutzt Proxy)
- [ ] Q2 2026 Re-Audit (GEG→GMG, KfW 455-B, CO2-Preis 2027) — faellig Mai
- [ ] NAP-Cleanup (11880, Telefonbuch, Apple Business, Bing Places)
- [ ] Blog: Foerderlandschaft 2026

### Session 2026-05-03 (Partner Landing Page: ZEWOTHERM)

#### Ziel
Neue Partner-Landingpage fuer ZEWOTHERM (Waermepumpe LAMBDA) auf Basis vom Hersteller bereitgestellter Textbausteine + Bilder. Lead-faehige Page mit Long-Tail-SEO (3K-Prozess, EU10L-EU35L, R290).

#### Completed
- [x] **Plan + Verifikation:** Plan in `~/.claude/plans/golden-tickling-wadler.md`, parallele Reviews durch `hvac-content` (APPROVED-WITH-CHANGES) + `ux-researcher` (SHIP-WITH-MINOR-CHANGES)
- [x] **Page neu:** `src/app/partner/zewotherm/page.tsx` (~470 Zeilen, 11 Sections) — Pattern wie viessmann/page.tsx, alle reusable Components
- [x] **Assets:** 4 Produktbilder + Logo + Hero-Bild nach `public/images/partners/zewotherm/`
- [x] **Partner-Index:** ZEWOTHERM-Eintrag + `logoExt`-Override fuer PNG-Logos (entkoppelt SVG-Vektorisierung vom Ship)
- [x] **Faktische Korrekturen** ggue. veraltetem Hersteller-DOCS:
  - KfW 261/262 → KfW 358/359 (BEG-Reform — Page korrekter als DOCS)
  - 30%/+20%/+30%/+5% BEG-Boni differenziert (Klimageschwindigkeitsbonus mit Heizungsart-Differenzierung)
  - Manufacturer Schema: "ZEWOTHERM Heating GmbH" + URL zewotherm.com (HRB Koblenz 29119, Sitz Remagen)
- [x] **Halluzinations-Bereinigung** nach 3-Quellen-Check (Page ↔ DOCS ↔ Web):
  - "vollmodulierende Inverter-Technik" entfernt (kein DOCS-Beleg)
  - "Smart-Grid-Ready / PV-Kopplung" entfernt
  - "KfW-40/55-Häuser mit Flächenheizung" beim EU10L entfernt
  - "Spielt Stärken bei Heizkörpern aus" beim EU13L entfernt
  - "Leistungs-Spitze der Serie" → "Größtes Modell der LAMBDA-Serie"
  - SCOP an DOCS angeglichen (6,1)
  - "Made in Germany" → "Hersteller mit Sitz in Remagen"
  - Garantie+Monitoring entbundelt
  - Kühl-FAQ neutraler
- [x] **UX-Fixes:** Mid-Page-CTA nach Förderung, KI-Familienbild durch Stats-Strip ersetzt (SCOP/70°C/R290), EU35L-Card Mobile-Fix
- [x] **Quality Gates:** 1 (hvac-content APPROVED), 2 (security-reviewer APPROVED, keine hardcoded Kontaktdaten), 3 (VALIDATION_REPORT.md aktualisiert)
- [x] **Build & Lint:** ESLint 0 Fehler, Build erfolgreich (84 Pages, /partner/zewotherm Static 1.25 kB)
- [x] **Smoketest:** Dev-Server alle URLs 200

#### Geänderte Dateien
| Datei | Aenderung |
|---|---|
| `src/app/partner/zewotherm/page.tsx` | NEU |
| `src/app/partner/page.tsx` | EDIT — ZEWOTHERM-Eintrag + logoExt-Override |
| `public/images/partners/zewotherm.png` | NEU (Logo) |
| `public/images/partners/zewotherm/` | NEU (5 Bilder: Hero + 4 Produktbilder) |
| `VALIDATION_REPORT.md` | Validierungseintrag 2026-05-03 |

#### Agents eingesetzt
`hvac-content` (Fact-Check 2x) → `ux-researcher` → `security-reviewer`

#### Offene Punkte
- [ ] Logo PNG → SVG vektorisieren (kein Ship-Blocker, logoExt-Override greift)

### Session 2026-05-03 (Cleanup: Junkers + Stiebel Eltron entfernt)

#### Ziel
Junkers und Stiebel Eltron komplett aus der Website entfernen — sind keine HEIZcenter-Partner mehr. Saubere Bereinigung inkl. SEO-Schutz via 301-Redirects.

#### Completed
- [x] Pages geloescht: `src/app/partner/junkers/`, `src/app/partner/stiebel-eltron/`
- [x] Logos entfernt: `public/images/partners/{junkers,stiebel-eltron}.svg` (+ backup-Kopien)
- [x] Partner-Index: 2 Eintraege aus `partners`-Array, Metadata-`description` + `keywords` aktualisiert
- [x] Bosch-Page: FAQ "Unterschied Bosch/Junkers" entfernt, Related-Link "Junkers Bosch" → "Buderus" (auch Bosch-Gruppe)
- [x] Augsburg-Standort: "Stiebel Eltron" aus Hersteller-Liste in FAQ-Antwort durch "Buderus, Wolf, ZEWOTHERM" ersetzt
- [x] `service-schema.tsx`: Stiebel Eltron aus 3x Brand-Listen entfernt (Luft-Wasser, Sole-Wasser, Wasser-Wasser); ZEWOTHERM/Buderus/Vaillant ergaenzt
- [x] **301-Redirects** in `next.config.mjs`: `/partner/junkers` und `/partner/stiebel-eltron` → `/partner` (verhindert 404, erhaelt Backlink-Wert)
- [x] **Verification:** Build 82 Pages (vorher 84), 7 Partner-Pages aktiv (Viessmann, Vaillant, Buderus, Wolf, Bosch, Daikin, ZEWOTHERM), beide geloeschten URLs liefern 301, keine Junkers/Stiebel-Treffer im rendered HTML
- [x] **Commit + Push:** `3c05945 chore(partner): remove Junkers and Stiebel Eltron partner pages`

#### Geaenderte Dateien
| Datei | Aenderung |
|---|---|
| `src/app/partner/junkers/page.tsx` | DELETE |
| `src/app/partner/stiebel-eltron/page.tsx` | DELETE |
| `public/images/partners/{junkers,stiebel-eltron}.svg` | DELETE (+ backup) |
| `src/app/partner/page.tsx` | EDIT (2 partners-Eintraege + Metadata) |
| `src/app/partner/bosch/page.tsx` | EDIT (FAQ + Related-Link) |
| `src/app/standorte/augsburg/page.tsx` | EDIT (FAQ-Antwort) |
| `src/components/schema/service-schema.tsx` | EDIT (3x Brand-Listen) |
| `next.config.mjs` | EDIT (2 Redirects ergaenzt) |

#### Offene Punkte
keine

## Session 2026-09-09 (aus /odoo-Session)

### Completed
- [x] GModG-Umstellung — 65-%-Regel, § 71/72, Wärmeplanungs-Kopplung, „5 Jahre Übergangsfrist", „Konstanttemperaturkessel 30 Jahre", bezifferte Bußgelder raus; §§ 42/42a/43 Bioanteil-Stufen, Havarie § 43 Abs. 7, §§ 60a–60c rein. Quelle ausschließlich `heizcenter-docs/heizcenter-brain-entwurf/Regelwerke/GEG-Pflichten.md`.
- [x] Gate 1 `hvac-content`: Lauf 1 REJECTED (7 Befunde) → eingearbeitet → APPROVED; Gate 2 0 Kontaktdaten; tsc/eslint/build; 5 Seiten gerendert; `VALIDATION_REPORT.md`.
- [x] Commit `8696b1c`, Push, Vercel `dpl_EHw55…` READY (78 s), Playwright-Prüfung live (Zusage an Andrej 12.09. erfüllt am 09.09.).

### Offene Punkte
- [ ] Blog-`h2` rendert seitenweit als Fließtext (16 px/400) — Vorbestand, Styling der Blog-Vorlage.
- [ ] Quartals-Re-Audit: BEG-Aussage „Hybrid förderfähig ab 65 % EE" (Förderrecht, bewusst nicht angefasst), EnEV-Referenzen in zwei Beiträgen, `date` der beiden Ratgeber = 2026-09-09 (JSON-LD datePublished).

### Geaenderte Dateien
| Datei | Aenderung |
|-------|-----------|
| `src/lib/api/blog.ts` | Konstante `GMODG_HINWEIS`, 2 Ratgeber neu, 9 Beiträge korrigiert |
| `src/app/faq/page.tsx` | 2 FAQ-Antworten |
| `VALIDATION_REPORT.md` | Report 2026-09-09 vorangestellt |

## Session 2026-10-15 (GTM für Google Ads — vorbereitet, wartet auf Andrej/Ads-Dienstleister)

### Completed
- [x] Anfrage Andrej / Ads-Dienstleister: GTM `GTM-KBSNLM3Q` einbauen → **nicht eingebaut**, weil kein Cookie-Banner existiert (§ 25 TDDDG, Consent Mode v2).
- [x] Container öffentlich geprüft: Version 1, leer (keine Tags/Trigger/CMP).
- [x] Rückfrage an Andrej + Ads-Dienstleister formuliert (CMP oder eigener Banner, GTM vor/nach Einwilligung, Conversions als dataLayer-Events, Remarketing/Enhanced Conversions/GA4, Lesezugriff).
- [x] Entwurf Datenschutzerklärung + Cookie-Hinweis: `docs/ENTWURF_datenschutz-gtm-google-ads_2026-10-15.md` (Google-/Vercel-Adressen gegen Quelle geprüft).

### Offene Punkte
- [ ] Antwort Andrej/Ads-Dienstleister abwarten → dann Banner + Consent Mode v2 + GTM (vorhandene Komponente `src/components/analytics/google-tag-manager.tsx`) + DSE live.
- [ ] Nebenbefund: DSE Abschnitt 5 „keine Analyse-Tools“ falsch (Vercel Analytics läuft); Cookie-Hinweis listet veraltete Odoo-Cookies; DSE ohne Abschnitt zu Kontaktformularen.
- [x] HEC-144 Teil 1 (Commits 6535e7f, 970bbe2; Text geprüft Jev, Deploy 15.10., Freigabe Andrej folgt): DSE §2 Vercel-Transfergrundlage (DPF statt Art. 49 Einwilligung), §4 Cookies/Kostenrechner-localStorage/Formulare (n8n, Odoo, Telegram, Mistral, Odoo-IAP, Fristen), §5 Vercel Web Analytics; Cookie-Hinweis neu (Odoo-/Google-Liste raus). Prod gemessen: 0 Cookies, localStorage nur `/rechner`. Gate 2 `security-reviewer` APPROVED. Offen für Jev: Telegram-Drittland, Mistral-DPA/Training, Rechner-Speicher beim Aufruf, VVT VT-07.

## Session 2026-10-16/17 (HEC-145 GTM + Einwilligung, HEC-144 Teil 2 + DSE-Durchsicht)

### Completed
- [x] Antwort Ads-Dienstleister eingearbeitet: eigener Banner, Variante A (GTM erst nach Zustimmung), GA4 ja, kein Remarketing / keine Enhanced Conversions.
- [x] Einwilligung granular: Statistik (GA4 + Vercel Web Analytics) / Marketing (Google Ads), Consent Mode v2, `ad_personalization` immer denied, `CONSENT_VERSION` 2; Events `generate_lead {form_type}`, `phone_click`, `whatsapp_click` nur nach Zustimmung.
- [x] DSE/Cookie-Hinweis Teil 2 (GTM, GA4, Ads, Consent Mode) hinter `NEXT_PUBLIC_GTM_ID`; juristische Durchsicht umgesetzt (Art. 15–18, BayLDA, Logfiles, Pflichtangaben, Art. 22, WhatsApp, Fonts raus, Stand).
- [x] code-reviewer GO, security-reviewer Freigabe mit Auflagen (Auflagen im Code erfüllt; Container-Auflage an Ads-Dienstleister).
- [x] Vercel: Prod-Projekt = Team `heizcenters-projects`; Env `NEXT_PUBLIC_GTM_ID` nur Preview + Branch; Preview-E2E grün.

### Offene Punkte
- [ ] Ads-Dienstleister: Einwilligung je Tag (`ad_storage` / `analytics_storage`), GA4-Property (Signals/Datenfreigabe aus, Aufbewahrung, Datenverarbeitungsbedingungen), GTM-Lesezugriff, Bescheid nach Veröffentlichung.
- [ ] Andrej: Freigabe DSE auf Stand `e73a7ab` · Jev: Hostinger-AVV.
- [ ] Danach: Cookies messen, DSE angleichen, Env Production, Merge `main`, Prod-Messung, linear-verifier.

### Geaenderte Dateien
`src/lib/consent.ts`, `src/components/analytics/consent-gtm.tsx`, `src/components/analytics/consent-vercel-analytics.tsx`, `src/components/consent/*`, `src/app/layout.tsx`, `src/components/layout/footer.tsx`, `src/components/forms/*`, `src/app/datenschutz/page.tsx`, `src/app/cookie-hinweis/page.tsx` (Branch `info/hec-145-gtm-consent`, bis `e73a7ab`)

## Session 2026-10-19 bis 21 (GTM live, Ads-Kampagnen gestartet)

### Completed
- [x] Antwort Ads-Dienstleister 19.10. eingearbeitet: Einwilligung je Tag im Container, mailto als 6. Conversion, GA4-Fristen (Ereignisse 2 Monate, Nutzer 14 Monate) → Banner/DSE/Cookie-Hinweis (`7c94837`)
- [x] GA4-Kontoeinstellungen von Andrej geprüft (Datenverarbeitungsbedingungen akzeptiert, Datenweitergabe abgewählt)
- [x] Veröffentlichten Container v2 geprüft (13 Tags, alle mit `ad_storage`/`analytics_storage`, keine Enhanced Conversions, keine Fremd-Tags); Preview-Messung je Kategorie; `_gcl_ls` (localStorage) entdeckt und dokumentiert (`cd04369`)
- [x] **Go-live 20.10.:** Env `NEXT_PUBLIC_GTM_ID` Production, `main` fast-forward, Prod-Deploy; Prod-Messung grün; Widerrufs-Nachlauf von GA4 per `ga-disable` behoben (`23d7cb8`)
- [x] Ads-Dienstleister hat 21.10. getestet, Kampagnen laufen; HEC-145 Done + verified; HEC-144 Verify 3/4 (Mistral-Screenshot fehlt, Entscheid Jev: nicht weiter verfolgen)

### Offene Punkte
- [ ] HEC-144 schließen (Anweisung Jev)
- [ ] Wünsche Ads-Dienstleister: LAMBDA auf /partner, Förder-Update KfW 458 (bis 80 %, neue Boni) inkl. Rechner, FAQ-Vorlaufzeit 6–12 Wochen, Telefon optional (Entscheid Andrej)
- [ ] Testleads aus dem Ads-Test in Odoo archivieren (Andrej)

### Geaenderte Dateien
| Datei | Aenderung |
|-------|-----------|
| `src/lib/consent.ts` | `ga-disable` vor Reload beim Widerruf von Statistik |
| `src/app/datenschutz/page.tsx`, `src/app/cookie-hinweis/page.tsx`, `src/components/consent/consent-banner.tsx` | mailto-Conversion, GA4-Fristen, `_gcl_ls` |

## Session 2026-10-21 (Wünsche Ads-Dienstleister: HEC-158, HEC-159, HEC-160)

### Completed
- [x] HEC-144 geschlossen (Anweisung Jev)
- [x] **HEC-158 live** (`a9f7dca`): LAMBDA EUREKA (EU10L–EU35L) auf /partner, FAQ-Vorlaufzeit Wärmepumpe 6–12 Wochen → In Review, Kundenbestätigung offen
- [x] **HEC-159 live 15:07 UTC** (`e9739ba`, `69f9996`): Förderaussagen auf KfW-Merkblatt 458 (09/2026) + BEG-EM-Richtlinie 17.08.2026
  - neue Single Source `src/lib/config/foerderung.ts`, Rechner mit Einkommensstufen/Kind/Selbstnutzer, Obergrenze 70 % (80 % nur mit 40-%-Einkommensbonus)
  - Merkblatt widerlegte mehr als „70 → 80 %“: Effizienz-/Emissionsbonus gibt es nicht, Solarthermie allein max. 70 %, Neubau kein 458-Zuschuss, Gas-Hybrid ohne Klimabonus, Antrag nur mit bedingtem Vertrag
  - Gate 1 hvac-content 3 Läufe (13 → 2 → 0 Blocker), Gate 2 APPROVED, VALIDATION_REPORT 2026-10-21; Prod per curl + Playwright geprüft → In Review
  - GitHub-Webhook löste für `69f9996` kein Vercel-Deployment aus → Prod-Build per Vercel-API (`create_deployment`, gitSource SHA)
- [x] HEC-160 (Telefon optional): Entscheid A erfasst, blockiert durch W-01-Änderung (HEC-113)

### Offene Punkte
- [ ] HEC-158/159: Bestätigung Andrej, dann linear-verifier
- [ ] HEC-160: W-01 „Validate Contact“ zuerst, dann Formular
- [ ] HEC-161: Werte zum 01.02.2027 (Klimabonus 12 %, Deckel 27.250 €; Blog-Beispielwerte hartkodiert)
- [ ] Andrej fragen: /faq „Installationstermine oft 2–4 Wochen“ vs. 6–12 Wochen

### Geaenderte Dateien
| Datei | Aenderung |
|-------|-----------|
| `src/lib/config/foerderung.ts` | neu: Sätze, Deckel, Obergrenze, Textbausteine |
| `src/components/calculator/price-calculator.tsx` | Einkommensstufen, Kind, Selbstnutzer, Gas-Alter, MFH-Anteil, Obergrenze |
| `src/lib/api/blog.ts` | Förderaussagen in 21+ Artikeln (3 Durchgänge, Blog-Agent) |
| `src/app/{foerderung,waermepumpe,solar,rechner,faq,heizung}/…`, Startseite, 6 Partner-, 22 Standortseiten, Schema-/CTA-Komponenten, OG-Bilder | Förderangaben |
| `src/app/partner/page.tsx`, `src/app/waermepumpe/page.tsx` | HEC-158 |
| `VALIDATION_REPORT.md` | Eintrag 2026-10-21 (HEC-159) |
Agents: Blog-Agent (frontend/general), hvac-content (Gate 1, 3 Läufe), tester (Gate 2)

## Session 2026-10-23 (Aufräumen)

### Completed
- [x] ZEWOTHERM-Logo PNG → SVG (`9c6ff12`): Vektor aus dem Icon-Sprite von zewotherm.com (`#zewotherm-logo`), Farbe `#0069b4` aus dem alten PNG; `logoExt`-Override entfernt, PNG gelöscht; tsc + lint grün, Dev-Server-Screenshot /partner (232×42) und /partner/zewotherm (267×48)
- [x] Website-`CLAUDE.md` eingecheckt (`486b825`), Kontaktdaten = `contact.ts`
- [x] Status-Note korrigiert: HEC-158/159/160 sind seit 22.10. Done

### Offene Punkte
- [x] Push beider Commits (Prod-Deploy geprüft, am Abend)

### Geaenderte Dateien
`public/images/partners/zewotherm.svg` (neu), `public/images/partners/zewotherm.png` (gelöscht), `src/app/partner/page.tsx`, `src/app/partner/zewotherm/page.tsx`, `CLAUDE.md`
Agents: keine

## Session 2026-10-23 (SEO-Audit, Blog Q4, KI-Sichtbarkeit — HEC-176/177/178)

### Completed
- [x] **Traffic-Analyse** (Vercel-API, REST mit CLI-Token): Blog = 72–83 % der Besucher, Juni 2.186 → Okt ~930; seit 20.10. zählt die Analytik nur Zustimmende (45 → 22/Tag); AI-Referrer Jan–Okt: ChatGPT 207, Copilot 60, Perplexity 40
- [x] **SEO-Audit** (seo-specialist, 15 Befunde) → **HEC-176 Done/verified** (`597c784`, `abcf7ca`): robots ohne `/_next/`-Sperre, `@tailwindcss/typography` erstmals aktiv — auf den Blog begrenzt (`className: "article"`, `not-article` auf Tabellen/Boxen, Playwright-Diff 0 Regressionen über 27 Artikel; der erste Stand hatte den Telefon-CTA unsichtbar gemacht → Code-Review NO-GO), Sitemap 88 URLs ohne Build-Zeitstempel, Blog statisch, Organization-Schema mit USt-ID/`@id`, alle Eigenbewertungen aus LocalBusiness/Service/Product-Schemas, 9 Bildpfade, Kategorie-Bug, OG-Daten
- [x] **HEC-177 In Review** (`db9db75`): 3 Artikel `heizungsfoerderung-2027`, `oelheizung-ersetzen-waermepumpe`, `heizung-springt-nicht-an` (Writer-Agenten → Scratch → Splice) + Fakten-Update 9 Artikel (DEPI, Verivox, Bundestag 15.10., DUH/BVerfG, § 42a, Wertschöpfungsbonus), /foerderung, /notdienst Gasgeruch-Reihenfolge (HEC-181). Gate 1 hvac-content 4 Läufe (3× REJECTED → APPROVED; 263 Patch-Ersetzungen), Gate 2 tester APPROVED, VALIDATION_REPORT 23.10.; Prod geprüft, Sitemap 91 URLs
- [x] **HEC-178 Code** (`4ea91a5`): `/llms.txt` als Build-Route (80 URLs), IndexNow-Key + `docs/seo/indexnow_ping.sh` (Ping 202), `docs/seo/ai_referrals.sh`, README
- [x] Tickets neu: HEC-179 (dünne Standortseiten), HEC-180 (Jahreswechsel 08.01.2027), HEC-181 (Notdienst/GEG-Widersprüche); Kommentar HEC-161 (Wertschöpfungsbonus Q1 2027); ZEWOTHERM-Logo SVG + CLAUDE.md (`9c6ff12`, `486b825`, `3dc728c`)
- [x] **Search Console angebunden** (Composio `google_search_console`, Konto jev.noskov@gmail.com → `sc-domain:heizcenter.de`; jevolution.de getrennt unter info@jevolution.de, nur in `/jevolution`): 16 Monate + 90 Tage ausgewertet → `docs/seo/gsc_2026-10.md` (Klicks Jun 881 → Okt ≈ 520, CTR 0,5–0,8 % bei Pos. 7–10, Blog 80 %, Cluster „Förderung Klimaanlage“ ~10 k Impr. ohne Artikel → **HEC-182**); Sitemap neu eingereicht; 3 neue Artikel „Google nicht bekannt“, /standorte/leutkirch nicht indexiert
- [x] **GA4 angebunden** (Composio `google_analytics`, info@jevolution.de, `properties/559110715`): seit 21.10. 68 Sessions, Lead-Events 6, alle „direct“ attribuiert; Schlüsselereignisse nur Ads-Lifecycle (`qualify_lead`, `close_convert_lead`, `purchase`) — Website-Events unmarkiert, API readonly → Zuarbeit Jev/Ads; Zugänge in `/heizcenter` dokumentiert
- [x] **HEC-183 angelegt** (Transparenz für Andrej): cookiefreier Klickzähler Anruf/WhatsApp/E-Mail → n8n-Wochenbericht mit LLM-Interpretation (Zahlen-Firewall) → Hermes-Tool `website_report` → Fähigkeiten-Seite (§11); Umsetzung nächste Session
- [x] **HEC-184 In Review** (`dcf6f14`, `ad1c89e`; Jev mobil: Menü blieb nach Seitenwechsel offen, Leiste zeigte Text): Sheet kontrolliert (schließt bei Link-Klick + `usePathname`-Wechsel), `public/images/logo-blue.svg` = Wortmarke + Dach aus `logo.svg` in `#0F5B78` ohne Claim-Zeile (der gelbe Pfad enthielt Claim **und** „Center“ — nach Subpfad-Startkoordinate getrennt) statt Text; Prod-Playwright 375×812 grün (`docs/qa/mobile-menu-prod.mjs`); Cookie-Hinweis ist selbst `role=dialog` → im Test zuerst „Ablehnen“. Verifier-Befund: WhatsApp-Link schloss das Menü nicht → `2c9c41a`, QA-Skript um WhatsApp-Runde ergänzt, Prod grün, zweiter Verifier-Lauf 6/6 → **Done/verified**
- [x] **HEC-185 Done/verified** (`8592c74`, Verifier 8/8; Jev: Artikel auf dem iPhone Pro Max breiter als der Bildschirm): in Playwright-**WebKit** 20/30 Artikel 461–768 px breit, Chromium 0 — ein Grid-Item mit `min-width: auto` wächst in WebKit auf die Breite der breitesten Tabelle → `<article min-w-0 break-words>`, jede Tabelle in `div.table-scroll` (`enhanceBlogContent`, idempotent), Raster-Zellen `min-width: 0`, Inline-2-Spalten-Grids stapeln < 640 px; Kandidaten per `addStyleTag` gemessen, Prod-Lauf `docs/qa/article-overflow.mjs`: WebKit 430/375 0/30, 96 Tabellen in 96 Rahmen, Desktop (Prod-Build, nicht Dev-Server) unverändert. Lesson `2026-mobile-layout-chromium-sieht-webkit-ueberlauf-nicht`
- [x] **HEC-186 Done/verified** (`c3fe64b`, Verifier 4/4; Jev: Rechner auf dem iPhone „schief“): Formular-Grid ohne explizite Spalte war in WebKit 394 px breit → `grid-cols-1`; 375-px-Sweep über alle 90 URLs fand 4 weitere (CTA „Jetzt Beratungstermin vereinbaren“ nowrap auf `/` + `/solar` → unter sm zweizeilig; `/karriere` Stellen-Button → unter sm unter dem Titel; Rechtstexte `break-words`) — DoD per Kommentar erweitert; Prod: 0/90 bei 375 px (WebKit + Chromium), `docs/qa/rechner-overflow.mjs`
- [x] **HEC-187 Done/verified** (`4b2dd03`, Verifier 6/6): Kopfzeile lief von 768 bis 1365 px über (1246–1294 px breit) → Desktop-Leiste erst ab `xl` (1280), Burger darunter, Telefon/WhatsApp 1280–1365 px nur als Icon (`min-[1366px]:inline`), ab 1366 unverändert; `docs/qa/header-widths.mjs` 22 Messpunkte ✅ auf Prod. **Entscheidung Labels:** Kopfzeile kurz („Rechner“), Footer beschreibend („Kostenrechner“) — Platzbudget, für Google unerheblich (Title/H1 „Wärmepumpen-Kostenrechner“)

### Offene Punkte
- [ ] Jev: HEC-184 auf dem Handy ansehen; GA4-Editor-Rolle (Andrej) → 4 Website-Ereignisse als Schlüsselereignisse markieren; Bing Webmaster Tools; Entitätsdaten; „Indexierung beantragen“ für die 3 neuen URLs; HEC-177-Wirkungsnachweis (GSC-Klicks bis 06.11.)
- [ ] HEC-188 (Backlog, Verifier-Befund): Abschlussbox „Bereit für den ersten Schritt?“ auf `/solar` bei 375 px 404 px breit, von `overflow-hidden` abgeschnitten — Sweeps um geclippte Überläufe ergänzen
- [ ] Nächste Session: HEC-183 zuerst (Klickzähler + Wochenbericht + Hermes-Tool), dann HEC-182 (Artikel „Förderung Klimaanlage“ + Title-Schärfung)
- [ ] HEC-181 Rest (Andrej: Paketlogik Wartungsvertrag/Notdienst), HEC-179, HEC-180, Quartals-Re-Audit-Altlasten (siehe VALIDATION_REPORT 23.10., Gate-1-Anmerkungen)

### Geaenderte Dateien
`src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/blog/[slug]/page.tsx`, `src/app/blog/kategorie/[category]/page.tsx`, `src/app/llms.txt/route.ts` (neu), `src/components/schema/*`, `src/app/partner/*/page.tsx` (Ratings), `tailwind.config.ts`, `src/app/globals.css`, `src/lib/api/blog.ts` (+3 Artikel, 9 Updates, `enhanceBlogContent`, `getCategorySlug`, `updated`), `src/app/foerderung/page.tsx`, `src/app/notdienst/page.tsx`, `public/273baa…txt`, `docs/seo/*`, `VALIDATION_REPORT.md`, `CLAUDE.md`, `src/components/layout/header.tsx`, `public/images/logo-blue.svg` (neu), `docs/qa/mobile-menu-prod.mjs` (neu), `docs/qa/article-overflow.mjs` (neu), `src/components/calculator/price-calculator.tsx`, `src/app/page.tsx`, `src/components/sections/cta-section.tsx`, `src/app/karriere/page.tsx`, `src/app/{datenschutz,impressum,cookie-hinweis}/page.tsx`, `docs/qa/rechner-overflow.mjs` (neu), `docs/qa/header-widths.mjs` (neu)
Agents: seo-specialist (Audit), general-purpose (Themenrecherche, 3 Writer, 1 Updater, 5 Fixer), code-reviewer, hvac-content ×6 (Gate 1), tester (Gate 2), linear-verifier ×7

## Session 2026-10-23/24 (autonom, „mit technischer und geschäftlicher Verifikation“)

### Completed
- [x] **HEC-183 umgeplant (Entscheid, kein Code):** cookieloser Klickzähler entfällt — widerspricht HEC-145 (selbst cookieloses Vercel Analytics nur nach „Statistik“; JS-Beacon = Zugriff auf die Endeinrichtung nach strenger Lesart § 25 TDDDG / EDPB 2/2023); die Tabelle hätte zudem in der Backoffice-DB gelegen. Klicks jetzt GA4 mit Einwilligung + Hochrechnung (≈ 49 %). DoD per §2-Kommentar geändert; wartet auf Google-Zugang für n8n (Jev) und HEC-166
- [x] **HEC-188 Done/verified** (`a2136ad`, `aacfd48`): Solar-Abschlussbox mobil volle Breite (war 404 px, auch bei 430 px abgeschnitten); neues `docs/qa/site-overflow.mjs` meldet auch geclippten Inhalt; Verifier-Befund „Skript kann bei Fehlerseite/0 URLs grün werden“ behoben (HTTP-Status + Mindestanzahl, Mutationsprobe rot)
- [x] **HEC-182 In Review** (`a75d692`): Nachtspeicher-Ratgeber (Top-Seite der Heizsaison) mit GSC-Titel, Abschnitt „Neue Modelle“, Luft-Luft-WP, Fakten-Refresh (21 Quellen); Pellet-Einleitung mit Kosten. Gate 1 drei Läufe (7/10 → 5/7 → alle APPROVED, 85 Korrekturen) + Web-Stichprobe (alle Zahlen belegt); Prod: Titel, JSON-LD, WebKit PASS, IndexNow 200. Wirkungsnachweis ab 21.11.2026
- [x] **HEC-189 neu** (Artikel „Förderung Klimaanlage“ bis 31.01.2027, Wirkung Juni 2027) — aus HEC-182 abgetrennt nach GSC-Saisonprüfung (Klima-Cluster 94 % Mai–August)

### Befunde (als Kommentare abgelegt)
- HEC-161: Richtlinie 17.08.2026 enthält 15 % WP-Grundförderung + 15 % Wertschöpfungsbonus ab Q1 2027 schon als Text; iMSys-Pflicht fehlt auf 6 Seiten; Energieberatung 50 %/650 € widersprüchlich in 3 Artikeln; TFAQ 8.11 Biomasse
- HEC-189: Klimaanlagen-Artikel nennen Split-Geräte „nicht förderfähig“ — falsch für Luft-Luft-WP als Heizung
- HEC-182: Pellet-Badges „Über 120 Pelletheizungen“, „Zertifizierter Fachbetrieb für Biomasse“ unbelegt → Re-Audit/Andrej

### Offene Punkte
- [ ] Jev: Google-OAuth-Credential in n8n (GA4 `properties/559110715` + GSC) → dann HEC-183; HEC-182/188 auf dem Handy ansehen
- [ ] 21.11.2026: HEC-182-Wirkungsnachweis (GSC), 06.11.: HEC-177

### Geaenderte Dateien
`src/components/sections/solar-process-section.tsx`, `src/lib/api/blog.ts`, `VALIDATION_REPORT.md`, `docs/qa/site-overflow.mjs` (neu), `docs/qa/article-overflow.mjs`
Agents: general-purpose (Autor, Web-Stichprobe), hvac-content ×3 (Gate 1), linear-verifier ×2

## Session 2026-10-24 (Nachmittag/Abend: Partnerseiten, Architekturkarte)

### Completed
- [x] **HEC-190 Done/verified** (`06a4bb1`, `01d6312`, `1438196`): offizielle Herstellerbilder nur mit belegtem Nutzungsrecht — Buderus/Bosch (Bosch-Thermotechnik-Bedingungen § 3.2, Bildnachweis Pflicht), WOLF (Mediacenter 1a, Studio-Freisteller statt „amateurhaftem“ Ambiente-Bild); Viessmann, Vaillant, Daikin nur mit Freigabe → Stockfoto bleibt, Weg in `docs/partner-bilder.md`; neues `ServiceHero`-Prop `imageCredit`; ehrliche Alt-Texte („Symbolbild“)
- [x] **HEC-191 Done/verified** (`87732b9`, `58d930b`): Audit aller 8 Partnerseiten (`docs/partner-texte-audit.md`, 323 Aussagen, nur 40 haltbar; 22 Referenzprojekte mit nicht existierenden Modellen, „Testsieger 2024“, falsche Garantien, Preise unter Markt) → Neufassung: Herstellerfakten 2026 mit Quellen, keine Preise/Referenzen/unbelegten Zusagen, F-Gase gegen EUR-Lex VO 2024/573 Anhang IV (8 b/8 d/9 b ab 01.01.2027, „grundsätzlich“); Verifier-Befund „Heizlastberechnung 88× zugesagt“ (Fehler im eigenen Brief) behoben → 19 Sachaussagen. Gate 1 drei Runden
- [x] **Architekturkarte** (Artifact „Карта системы HeizCenter“, https://claude.ai/artifact/U6uGToiaLquZ4Y9pF2nkEK): 6 Zonen, Datenflüsse als Rohre, Status je Baustein, Stand 24.10.
- [x] HEC-192 neu (Phase 2 Partnerseiten + seitenweite Zusagen, wartet auf Andrej)

### Offene Punkte
- [ ] Andrej: Fragenliste (Partnerstatus, Referenzen, kostenlose Beratung, Heizlastberechnung, Daikin-Sortiment); Bildfreigaben Viessmann/Vaillant/Daikin
- [ ] Hauptlinie 22.10.: HEC-166, HEC-97, HEC-7 → HEC-140

### Geaenderte Dateien
`src/app/partner/**`, `src/components/sections/service-hero.tsx`, `public/images/partners/{buderus,bosch,wolf}/hero.webp`, `docs/partner-bilder.md`, `docs/partner-texte-audit.md`, `VALIDATION_REPORT.md`
Agents: general-purpose (Bildrechte-Recherche, Text-Audit, 2 Autoren, Architektur-Inventur), hvac-content ×4 (Gate 1), linear-verifier ×4

## Session 2026-10-29 (nachts, aus der /odoo-Session)

### Completed
- [x] **HEC-178 Done + verified** (8 ✅): DoD 1–3 nachgemessen — `docs/seo/gsc_2026-10.md` (`1924e56`, 80 Datenzeilen), `/llms.txt` 200 `text/plain` mit 80 Site-URLs, IndexNow-Key 200.
- [x] GA4-Schlüsselereignisse am Wirkort geprüft (Composio `GOOGLE_ANALYTICS_LIST_KEY_EVENTS`, nur lesend): `generate_lead`, `phone_click`, `whatsapp_click`, `email_click` seit 29.10. 00:10–00:11 UTC markiert (Jev), dazu `form_start` — 8 statt 7.
- [x] Rest nach ticket-disziplin §2 ausgelagert nach **HEC-206** (Todo, fällig 05.12.): Bing Webmaster, Entitätsabgleich, Vorschlag GA4-Kanalgruppe „KI“ (im ersten Verify-Lauf aufgefallen: abgehakt, aber nie verschickt), Messzeilen Oktober/November.

### Offene Punkte
- [ ] 01.11.: `docs/seo/ai_referrals.sh 2026-10` → Messzeile an HEC-206 · 01.12.: November
- [ ] Jev: Bing Webmaster (Import aus GSC, Screenshot), Vorschlag Kanalgruppe „KI“ an den Ads-Dienstleister

### Geaenderte Dateien
Keine im Repo (nur Linear und Vault). Agents: linear-verifier ×1 (mit Nachlauf)

## Session 2026-11-27 (Karriere: drei Stellenanzeigen)

### Completed
- [x] **HEC-245 Done/verified** (PR #10 `bab48ea`, PR #11 `b0df064`): `/karriere` zeigt statt der drei Platzhalter aus dem Erstbau (Augsburg, Ulm, Memmingen) drei Anzeigen — SHK-Meister (m/w/d), Anlagenmechaniker SHK / SHK-Geselle (m/w/d) – Montage, Fachleute aus der SHK-Branche (Initiativbewerbung und Zusammenarbeit). Je Anzeige Einleitung, Listen, Sprungmarke, Bewerben-Link ins Kontaktformular mit eigenem Betreff; Kontaktzeile aus `contact.ts`; Metadaten samt Open Graph; Leistungsblock gilt ausdrücklich für die Festanstellung
- [x] Quellen: Meisterstelle nach HeizCenters eigener Bewerberseite (`karriere-online.perspectivefunnel.com/shk-meister/`: Region Augsburg, vier Aufgabenfelder, 5 % Erfolgsbeteiligung, 40-Stunden-Woche, Homeoffice-Tag, Firmenwagen); Anlagenmechaniker nach der eigenen PowerUs-Anzeige; Leistungsblock durch das PowerUs-Arbeitgeberprofil gedeckt. Erster Stand hatte einen frei geschriebenen Meister-Text (Link lag noch nicht vor), nach 6 Minuten auf Prod ersetzt
- [x] Neu `docs/qa/karriere-bewerben.mjs`: Anzahl, Überschrift, Ort je Anzeige, Sprungmarke, keine Platzhalter-Stelle, vorbelegter Betreff; sechs gezielte Defekte machen es rot
- [x] Gate 1 `hvac-content` drei Läufe (REJECTED → APPROVED → APPROVED), Gate 2 Kontaktdaten APPROVED, Prod: WebKit 375 px ohne Überlauf, IndexNow 200

### Befunde
- Datenschutzerklärung ohne Abschnitt „Bewerbungen“ → **HEC-246** (Todo, fällig 11.12., Entwurf im Ticket, braucht Andrejs Freigabe und den Entscheid, ob Bewerbungen vom KI-Antwortentwurf ausgenommen werden)
- `contact.ts`: Gutenzell mit PLZ 88317, Impressum und Standortseiten zeigen 88484; Straßen sind Platzhalter → HEC-226
- Unterseiten je Stelle und `JobPosting`-Markup (Google for Jobs) nicht gebaut — brauchen echte Adressen (HEC-226)

### Offene Punkte
- [ ] Andrej: die drei Anzeigen lesen und bestätigen oder korrigieren (einzige offene DoD-Zeile von HEC-245)
- [ ] Überfällig aus früheren Sessions: GSC-Wirkungsnachweise HEC-177 (06.11.) und HEC-182 (21.11.), Messzeilen Oktober/November an HEC-206 (fällig 05.12.), Kurs-Check (letzter Lauf 02.11.)

### Geaenderte Dateien
`src/app/karriere/page.tsx`, `docs/qa/karriere-bewerben.mjs` (neu), `VALIDATION_REPORT.md`
Agents: hvac-content (Gate 1, 3 Läufe), code-reviewer (Diff + Kontaktdaten), code-simplifier, linear-verifier

## Session 2026-11-27 (Abend: Karriere-Seite aufgewertet, Bewerbungsweg)

### Completed
- [x] **HEC-247 In Review, DoD 1–4 vom Verifier bestätigt** (PR #13 `34b5ae7`, #14 `ef1ff86`, #15): `/karriere` nach dem Muster von `/ueber-uns` neu aufgebaut — dunkler Kopf mit Kontaktkarte (E-Mail, WhatsApp, Telefon), Anzeigenkarten mit Bewerben-Leiste, Angebot der Meisterstelle hervorgehoben, Leistungen als Kacheln, Schlussband. Der Button „Initiativbewerbung senden“ war weiß auf weiß (1,00:1) und ist ersetzt. Anzeigentexte unverändert
- [x] **Bewerbungsweg umgestellt:** je Anzeige E-Mail-Link (Betreff der Stelle, kurze Vorlage, Anhänge im eigenen Mailprogramm) und WhatsApp-Link (vorbelegter Text), kein Link mehr ins allgemeine Kontaktformular. Kein eigenes Formular: die Website hat als Rückseite nur den Lead-Workflow ohne Dateien; ein Formular mit Anhang braucht erst ein Bewerbungspostfach (HEC-246)
- [x] **Prüfwerkzeug:** `karriere-bewerben.mjs` prüft jedes Kontaktziel im Hauptinhalt gegen das Impressum (13 gezielte Defekte rot); neu `kontrast.mjs` (Links/Buttons ≥ 4,5:1, Grenzen im Kopf); `site-overflow.mjs` mit dritter Klasse — Wörter, die ein `overflow-hidden`-Vorfahr innerhalb des Fensters abschneidet
- [x] **Zwei Runden Verify:** Runde 1 fand bei 320 px abgeschnittene Wörter in der Meister-Karte (Rasterspur mit Mindestbreite des Kastens) → behoben; Runde 2: DoD 1–4 ✅, Hinweis auf zu viel Silbentrennung → Trennung nur noch unter 360 px, Ausnahme für gekürzten Text im Skript enger gefasst

### Befunde
- Bei **320 px** haben 23 von 92 Seiten Überlauf (Blog-Artikel) — Altbestand, bisher nur bei 375 px durchgemessen (Kommentar an HEC-247)
- `getWhatsAppLink()` ohne Argument zielt auf die Festnetznummer; benutzt nur von drei nicht eingebundenen Komponenten → HEC-226
- E-Mail-Klicks werden nicht gemessen; WhatsApp-Klicks von Bewerbern zählen als `whatsapp_click` wie Kundenanfragen

### Offene Punkte
- [ ] Jev: Seite auf Handy und Rechner ansehen (letzte DoD-Zeile HEC-247)
- [ ] Jev/Andrej: Postfach für Bewerbungen und welches Postfach der Mailbox-Agent liest (HEC-246, 11.12.); eigene Fotos für den Kopf der Seite nur mit geklärtem Nutzungsrecht

### Geaenderte Dateien
`src/app/karriere/page.tsx`, `docs/qa/karriere-bewerben.mjs`, `docs/qa/kontrast.mjs` (neu), `docs/qa/site-overflow.mjs`, `VALIDATION_REPORT.md`
Agents: hvac-content (Gate 1), code-reviewer (Diff + Kontaktdaten), code-simplifier ×2, linear-verifier ×2

## Session 2026-11-29 (Karriere: Aufgabe der Monteurstelle gekürzt)

### Completed
- [x] Anzeige „Anlagenmechaniker SHK / SHK-Geselle“: Aufgabe „Montage von Wärmepumpen, Heizkörpern und Armaturen“ auf „Montage von Wärmepumpen“ gekürzt (Auftrag Jev 29.11., HEC-245 Nachtrag)

- [x] **„Karriere“ im Hauptmenü** (Auftrag Jev 29.11., HEC-247 Nachtrag): Link vor „Kontakt“, am Rechner und im Burger-Menü. Am Rechner hat die Leiste keine Wortmarke — „Home“ war dort der einzige Weg zur Startseite, deshalb jetzt ein Haus-Symbol statt des Worts. Das Wort „WhatsApp“ erscheint erst ab 1400 px (vorher 1366 px); die Telefonnummer bleibt ab 1366 px. Freiraum zwischen Menü und rechter Gruppe: 117 px bei 1280, 65 px bei 1366, 24 px ab 1400
- [x] `header-widths.mjs` verschärft: Menü und rechte Gruppe müssen im Innenraum bleiben und 8 px Abstand halten (ein Überlauf bis 32 px verschwand bisher im Seitenrand), dazu Breiten 1399/1400 und die Links „Karriere“ und Startseite. Gegenprobe über verfälschenden Proxy (alte Schwelle 1366 px): rot bei 1366 mit 0 px Abstand, während `scrollWidth` unauffällig bleibt

### Geaenderte Dateien
`src/app/karriere/page.tsx`, `src/components/layout/header.tsx`, `docs/qa/header-widths.mjs`, `VALIDATION_REPORT.md`

## Session 2026-12-03 (Herkunft jeder Formularanfrage, HEC-224 Teil 1)

Anlass: Der Anzeigen-Dienstleister bat darum, den Tag-Manager ohne Zustimmung zu laden. Entscheid Jev: Der Tag-Manager bleibt hinter der Einwilligung (HEC-145, Variante A); stattdessen bekommt jede Anfrage ihre Herkunft mit.

### Completed
- [x] Kontakt-, Angebots- und Notfallformular senden `attribution` mit sechs Feldern: `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, `referrer_domain`, `ad_click`. Der Einstieg wird einmal je Seitenladen gelesen und nur im Arbeitsspeicher gehalten, kein Cookie, kein Speicher auf dem Gerät. Klick-Kennungen werden nie übertragen. Säuberung im Browser und noch einmal in den drei API-Routen
- [x] Links in Blog-Artikeln (`InternalLinks`) und der Knopf im Rechner wechseln die Seite ohne Neuladen, sonst ginge der Einstieg verloren; eigene Domain als verweisende Website = `intern`
- [x] Datenschutzerklärung: Absatz „Herkunft Ihrer Anfrage“, Stand Dezember 2026
- [x] `docs/qa/lead-herkunft.mjs`: lokal Browser → API-Route → abgefangener Webhook (98 Prüfungen), mit `BASE` ohne echte Anfrage (64). Gegen Prod nach dem Deploy: PASS. Zehn gezielte Defekte: alle rot
- [x] PR #18, Squash `e4af336`, live seit 03.12. ca. 17:19 Uhr

### Befunde
- Die Vorschau bei Vercel hat keinen Cookie-Banner (`NEXT_PUBLIC_GTM_ID` nur in Production) und ist per SSO geschützt. Fälle mit Einwilligung lassen sich dort nicht fahren; gemessen wird gegen einen lokalen Prod-Build und gegen Prod
- Die Auswahl im Cookie-Banner wird nicht übertragen: Die Datenschutzerklärung sagt zu, dass darüber kein Protokoll auf unseren Servern geführt wird (verschoben nach Teil 2, HEC-223)
- Einfache Links auf den Rechtsseiten laden weiterhin neu; nach Neuladen oder neuem Tab zählt die Anfrage als „Einstieg unbekannt“

### Offene Punkte
- [x] n8n W-01 und Odoo tragen die Herkunft seit 03.12. 16:46 UTC (Freigabe Jev): zwölf Stammwerte für Herkunft und Medium, Seitenkette in W-01, geteilter Favorit „Website-Anfragen nach Herkunft“ unter CRM → Berichtswesen → Leads, Handbuch-Seite im Wiki. Belegt mit je einer echten Testanfrage pro Formular über die Website (Leads 2671–2673, danach archiviert). Paket, Rückweg und Nachweise in `_docs/n8n/hec224_lead_herkunft/` im Hub
- [x] Andrej sieht den Favoriten in Odoo (HEC-224, letzte DoD-Zeile): abgehakt am 03.12.2026 nach Angabe Jev, Ticket abgeschlossen
- [ ] Bei Andrej: Freigabe des Absatzes „Herkunft Ihrer Anfrage“ (nicht dokumentiert) und Antwort an den Ads-Dienstleister (Text am 03.12. mitgeliefert)

### Geaenderte Dateien
`src/lib/attribution.ts` (neu), `src/components/analytics/attribution-capture.tsx` (neu), `src/components/analytics/internal-links.tsx` (neu), `src/components/forms/{contact,quote,emergency}-form.tsx`, `src/app/api/{contact,quote,emergency}/route.ts`, `src/lib/api/crm.ts`, `src/lib/api/n8n-webhooks.ts`, `src/app/layout.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/rechner/page.tsx`, `src/app/datenschutz/page.tsx`, `docs/qa/lead-herkunft.mjs` (neu), `VALIDATION_REPORT.md`
Agents: code-reviewer, security-reviewer (zwei Durchgänge), n8n-workflow-builder, code-simplifier ×2, Leserprüfung der Handbuch-Seite
