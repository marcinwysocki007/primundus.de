"use client";

import { useState, type ReactNode } from "react";
import { ABSCHNITT, AUGENBRAUE, EINLEITUNG, H2, SPALTE } from "@/components/start/stil";

// answer traegt seit dem 23.09.2026 Markup statt reinem Text — Grund unten bei der Preis-Frage.
interface FAQItem {
  question: string;
  answer: ReactNode;
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Was kostet eine 24-Stunden-Pflege ungefähr?",
      // data-nosnippet um die Betraege (23.09.2026). Martin sah bei der Suche nach „primundus"
      // einen Preis im Google-Ergebnis und fragte, warum. Der Text kam nicht aus unserer
      // Meta-Description — die ist preisfrei —, sondern aus dieser FAQ-Antwort: Google ignoriert
      // bei Markensuchen oft die Description und nimmt stattdessen Seitentext.
      // data-nosnippet verbietet Google, den umschlossenen Text fuer ein Snippet zu verwenden.
      // Fuer den Leser aendert sich NICHTS — die Zahlen stehen unveraendert auf der Seite.
      // Wichtig: Das wirkt nur auf sichtbares HTML, nicht auf JSON-LD. Deshalb ist der Preis
      // dort zusaetzlich entfernt (siehe app/page.tsx).
      answer: (
        <>
          Bei Primundus <span data-nosnippet>ab 2.150 €</span> im Monat für eine Person, je nach
          Pflegebedarf und Deutschkenntnissen der Betreuungskraft. Nach Pflegegeld,
          Entlastungsbudget und Steuerermäßigung bleiben bei Pflegegrad 3{' '}
          <span data-nosnippet>ab ca. 923 €</span> im Monat. Ihren genauen Preis zeigt der
          Online-Rechner in 2 Minuten.
        </>
      )
    },
    {
      question: "Wie schnell kann eine Betreuungskraft starten?",
      answer: "Eine Anreise ist schon in 3 Tagen möglich. Wann genau, richtet sich nach Ihrem Wunschtermin. Ist es dringend, rufen Sie uns an."
    },
    {
      question: "Was passiert, wenn die Betreuungskraft krank wird?",
      answer: "Wir stellen schnellstmöglich eine Ersatzkraft. Weil unsere Betreuungskräfte bei uns angestellt sind, können wir kurzfristig umplanen. Der Wechsel kostet nichts extra, es fallen nur die An- und Abreisekosten an."
    },
    {
      question: "Kann ich die Betreuung jederzeit kündigen?",
      answer: "Ja, die Betreuung ist täglich kündbar. Es gibt keine Mindestlaufzeit und keine versteckten Gebühren. Sie gehen kein Risiko ein."
    },
    {
      question: "Welche Zuschüsse kann ich von der Pflegekasse erhalten?",
      answer: "Je nach Pflegegrad können Sie Verhinderungspflege, Pflegegeld und weitere Leistungen nutzen. In unserer Kalkulation zeigen wir Ihnen genau, welche Zuschüsse Ihnen zustehen und wie sich der Eigenanteil reduziert."
    },
    {
      question: "Sind die Betreuungskräfte qualifiziert?",
      answer: "Alle Betreuungskräfte werden von uns persönlich geprüft. Sie verfügen über Erfahrung in der häuslichen Pflege und werden anhand Ihres individuellen Bedarfs ausgewählt."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // 09.11.2026 (Martin: „Überschriften linksbündig“): Kopf links an der Kante der übrigen Abschnitte, Zeile darüber und H2
  // im Stil der Startseite (components/start/stil.ts), weiße Karten ohne Rahmen auf pm-grund, Farben als Tokens.
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        <div className="mb-8">
          <p className={AUGENBRAUE}>
            Häufige Fragen
          </p>
          <h2 className={H2}>
            Noch Fragen? Hier sind Antworten.
          </h2>
          <p className={EINLEITUNG}>
            Wir beantworten die wichtigsten Fragen zur 24-Stunden-Pflege
          </p>
        </div>

        {/* items-start: Die offene Frage streckt die Karte daneben nicht mehr zu einem leeren weißen Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-4 md:gap-5 lg:gap-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-[20px] overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-pm-paper transition-colors duration-200"
              >
                <span className="font-semibold text-[16px] text-pm-ink pr-4 leading-[1.4]">
                  {faq.question}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                  openIndex === index ? "bg-pm-taupe rotate-180" : "bg-pm-line-soft"
                }`}>
                  <svg
                    className={`w-5 h-5 transition-colors duration-300 ${
                      openIndex === index ? "text-white" : "text-pm-taupe"
                    }`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-[400px]" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-6 pt-2">
                  <p className="text-[15px] leading-[1.7] text-pm-body">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8">
          {/* Auf pm-grund dunkler als vorher: pm-mute 3,0:1 → pm-body/80 ca. 6,6:1, pm-taupe 4,0:1 → pm-taupe-ink 5,9:1 */}
          <p className="text-sm text-pm-body/80 mb-4">
            Weitere Fragen? Wir beraten Sie gerne persönlich.
          </p>
          <a
            href="tel:+4989200000830"
            className="inline-flex items-center gap-2 text-pm-taupe-ink font-semibold text-[15px] hover:text-pm-ink transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Kostenlose Beratung: 089 200 000 830
          </a>
        </div>
      </div>
    </section>
  );
}
