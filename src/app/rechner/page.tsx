import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { PriceCalculator } from "@/components/calculator/price-calculator";
import { Calculator, CheckCircle, Info, Loader2 } from "lucide-react";
import { getCanonicalUrl } from "@/lib/seo";
import { CONTACT } from "@/lib/config/contact";
import { FOERDER_TEXT } from "@/lib/config/foerderung";

export const metadata: Metadata = {
  title: "Wärmepumpen-Kostenrechner | HeizCenter",
  description: "Berechnen Sie die Kosten Ihrer neuen Wärmepumpe inkl. Förderung. Kostenloser Online-Rechner mit detaillierter Aufschlüsselung.",
  keywords: ["Wärmepumpe Kosten", "Kostenrechner", "BEG Förderung", "Heizung Rechner"],
  alternates: {
    canonical: getCanonicalUrl("/rechner"),
  },
};

export default function RechnerPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#0F5B78] to-[#0F5B78] text-white py-20">
        {/* Background Image */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/Heizung_Modernisierung.webp"
            alt="Heizungsmodernisierung mit Wärmepumpe - Kostenrechner für Fördermittel"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-[#0F5B78]/60"></div>

        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Calculator className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Wärmepumpen-Kostenrechner
            </h1>
            <p className="text-xl text-white/90">
              Berechnen Sie in wenigen Schritten die Kosten Ihrer neuen Wärmepumpe inkl. staatlicher Förderung
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="container py-16">
        <div className="max-w-5xl mx-auto">
          <Suspense fallback={
            <div className="bg-gradient-to-br from-[#0F5B78]/5 to-[#0F5B78]/10 rounded-xl p-8 border border-[#0F5B78]/20 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <Loader2 className="h-12 w-12 animate-spin text-[#0F5B78] mx-auto mb-4" />
                <p className="text-slate-600">Rechner wird geladen...</p>
              </div>
            </div>
          }>
            <PriceCalculator />
          </Suspense>
        </div>
      </section>

      {/* Info Section */}
      <section className="bg-slate-50 py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Was beinhaltet die Berechnung?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg">
                <CheckCircle className="h-10 w-10 text-green-600 mb-4" />
                <h3 className="text-xl font-bold mb-3">Enthalten im Preis</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1"></span>
                    <span>Wärmepumpen-Gerät (inkl. Außen- und Inneneinheit)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1"></span>
                    <span>Installation durch zertifizierte Fachbetriebe</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1"></span>
                    <span>Hydraulischer Abgleich</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1"></span>
                    <span>Demontage und Entsorgung alter Heizung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-600 mt-1"></span>
                    <span>Inbetriebnahme und Einweisung</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-lg">
                <Info className="h-10 w-10 text-[#0F5B78] mb-4" />
                <h3 className="text-xl font-bold mb-3">Zusätzliche Kosten möglich</h3>
                <ul className="space-y-2 text-slate-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#0F5B78] mt-1">"</span>
                    <span>Erdarbeiten (bei Erdwärmepumpen)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0F5B78] mt-1">"</span>
                    <span>Zusätzliche Heizkörper oder Fußbodenheizung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0F5B78] mt-1">"</span>
                    <span>Warmwasserspeicher (falls nicht vorhanden)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0F5B78] mt-1">"</span>
                    <span>Elektroinstallation (Starkstromanschluss)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#0F5B78] mt-1">"</span>
                    <span>Dämmungsmaßnahmen bei Altbauten</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Förderung Info */}
      <section className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-green-50 p-8 rounded-lg border-2 border-green-200">
            <h2 className="text-2xl font-bold mb-4 text-green-900">
              KfW 458: Bis zu {FOERDER_TEXT.max} Zuschuss möglich
            </h2>
            <p className="text-green-800 mb-6">
              Die Bundesförderung für effiziente Gebäude (BEG) über das{" "}
              <a
                href="https://www.kfw.de/inlandsfoerderung/Privatpersonen/Bestehende-Immobilie/F%C3%B6rderprodukte/Heizungsf%C3%B6rderung-f%C3%BCr-Privatpersonen-(458)/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-green-900"
              >
                KfW-Programm 458
              </a>{" "}
              unterstützt Sie beim Umstieg auf eine Wärmepumpe mit attraktiven Zuschüssen:
            </p>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">{FOERDER_TEXT.grund}</div>
                <div className="text-sm text-slate-600">Grundförderung für alle Wärmepumpen</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">+{FOERDER_TEXT.klima}</div>
                <div className="text-sm text-slate-600">Klimageschwindigkeitsbonus (Antrag bis 31.01.2027, danach halbjährlich sinkend, ab 01.08.2028 entfällt er)</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">bis +{FOERDER_TEXT.einkommenMax}</div>
                <div className="text-sm text-slate-600">Einkommensbonus (40% bis 30.000€, 30% bis 40.000€, 10% bis 50.000€ Haushaltsjahreseinkommen)</div>
              </div>
            </div>
            <p className="text-sm text-green-700 mb-3">
              <strong>Hinweis:</strong> Der Rechner berücksichtigt Ihre Angaben zu Klimageschwindigkeits- und Einkommensbonus (Beispiel: {FOERDER_TEXT.grund} + {FOERDER_TEXT.klima} = 46%).
              Grundsätzlich höchstens {FOERDER_TEXT.maxStandard}, {FOERDER_TEXT.maxBedingung} (förderfähige Kosten bis {FOERDER_TEXT.kostenEfh} im Einfamilienhaus, maximal {FOERDER_TEXT.maxZuschussEfh} Zuschuss). Alternativ: Steuerbonus nach{" "}
              <a
                href="https://www.gesetze-im-internet.de/estg/__35c.html"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-green-900"
              >
                § 35c EStG
              </a>{" "}
              (20% über 3 Jahre).
            </p>
            <p className="text-xs text-green-600">
              Quellen:{" "}
              <a href="https://www.kfw.de" target="_blank" rel="noopener noreferrer" className="underline">KfW</a>,{" "}
              <a href="https://www.bafa.de" target="_blank" rel="noopener noreferrer" className="underline">BAFA</a>{" "}
              | Stand: Januar 2025
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0F5B78] text-white py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Persönliche Beratung gewünscht?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Unsere Experten erstellen Ihnen ein individuelles Angebot basierend auf Ihrer Immobilie und beraten Sie zu allen Fördermöglichkeiten.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/kontakt?tab=quote"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#FFCA28] text-slate-900 font-semibold rounded-lg hover:bg-[#F5B800] transition-colors"
              >
                Genaues Angebot anfragen
              </Link>
              <a
                href={`tel:${CONTACT.PHONE_LINK}`}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-[#FFCA28] text-[#FFCA28] font-semibold rounded-lg hover:bg-[#FFCA28] hover:text-slate-900 transition-colors"
              >
                {CONTACT.PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="container py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-100 p-4 rounded-lg">
            <p className="text-sm text-slate-600 text-center mb-2">
              <strong>Rechtlicher Hinweis:</strong> Die berechneten Kosten sind unverbindliche Richtwerte und können je nach individuellen Gegebenheiten variieren.
              Für ein verbindliches Angebot kontaktieren Sie uns bitte direkt.
            </p>
            <p className="text-xs text-slate-500 text-center">
              Förderinformationen ohne Gewähr. Bitte prüfen Sie die aktuellen Förderbedingungen bei der{" "}
              <a href="https://www.kfw.de" target="_blank" rel="noopener noreferrer" className="text-[#0F5B78] hover:underline">KfW</a> und{" "}
              <a href="https://www.bafa.de" target="_blank" rel="noopener noreferrer" className="text-[#0F5B78] hover:underline">BAFA</a>.
              Rechtsgrundlagen: BEG-Förderrichtlinie,{" "}
              <a href="https://www.gesetze-im-internet.de/estg/__35c.html" target="_blank" rel="noopener noreferrer" className="text-[#0F5B78] hover:underline">§ 35c EStG</a>.
              Stand: Januar 2025.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
