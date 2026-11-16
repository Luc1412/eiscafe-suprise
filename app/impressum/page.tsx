import type { Metadata } from "next";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum des Eis-Café Surprise in Berlin-Weißensee.",
  alternates: {
    canonical: "/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="section-shell min-h-[70svh] pt-28 pb-16 sm:pt-32 sm:pb-24">
          <p className="section-kicker">Rechtliches</p>
          <h1 className="mt-3 font-(family-name:--font-display) text-4xl font-bold text-[#201513] sm:text-6xl">
            Impressum
          </h1>

          <div className="legal-copy mt-10 max-w-3xl rounded-lg border border-[#efd7dc] bg-white p-6 shadow-sm sm:p-8">
            <p>
              <strong>Eis-Café Surprise</strong>
              <br />
              Langhansstr. 136
              <br />
              13086 Berlin
              <br />
              Tel.: 030 / 9251265
              <br />
              Internet: www.eiscafe-surprise.de
            </p>
            <p>Umsatzsteuer-Identifikationsnummer gem. § 27a UStG:</p>
            <p>DE 35/316/01026</p>
            <p>Inhaltlich Verantwortlicher gem. § 6 MDStV: Michaela Greupner</p>
            <h2>Haftungshinweis</h2>
            <p>
              Trotz sorgfältiger inhaltlicher Prüfung übernehmen wir keine
              Haftung für die Inhalte externer Links. Für den Inhalt der
              verlinkten Seiten sind ausschließlich deren Betreiber
              verantwortlich.
            </p>
            <h2>KI-Unterstützung</h2>
            <p>
              Bei der Entwicklung dieser Website und beim Verfassen von
              Website-Texten kamen KI-Werkzeuge zum Einsatz.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
