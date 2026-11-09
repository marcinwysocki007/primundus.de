// Die drei Schritte des Rechners — EINE Quelle für Startseite und Ortsseiten (24.09.2026).
//
// Wortlaut wie im Rechner. „Preis zuerst" (17.09.) ist seit 19.09. 10:32 aus: erst die Kontaktdaten, dann Preis und
// Pflegekräfte. Bis zum 24.09. lag der Wortlaut in der Startseite, und die Ortsseiten hatten in OrtAblauf eine eigene,
// ältere Fassung. Martin 24.09.: „Ablauf ist der alte." Ändert sich der Rechner, ändert sich hier ein Array — und jede
// Seite folgt (Memory ablauf-texte-folgen-rechner).
//
// 09.11.2026 (Martin: „Ablauf … bekommen denselben Wortlaut wie im Rechner“ → „auch primundus.de“): Titel und Text
// wörtlich aus ABLAUF_NACH_ABSENDEN (CAapp project 3/components/calculator/FormularPortal.tsx), inklusive der
// geschützten Leerzeichen. Schritt 1 hat dort keinen Text. Die grünen Plaketten je Schritt sind weg: Der Rechner hat
// keine, und „Bewerbungen am selben Werktag“ widerspräche „innerhalb von 60 Minuten“. Der Satz zum Mustervertrag stand
// bisher in Schritt 3 und steht jetzt als eigene Zeile unter den Schritten (MustervertragZeile), Wortlaut wie im
// Rechner (HowItWorks.tsx), Linkziel wie bisher.
import { AblaufBild } from './AblaufBilder'

const MUSTERVERTRAG = 'https://kundenportal.primundus.de/primundus-mustervertrag.pdf'

export const ABLAUF_SCHRITTE: readonly { titel: string; text?: string }[] = [
  { titel: 'Angebot und passende Pflegekräfte sofort sehen, inklusive aller Zuschüsse' },
  { titel: 'Bewerbungen innerhalb von 60\u00a0Minuten erhalten', text: 'Auf Wunsch: Pflegesituation kurz beschreiben, dann bewerben sich passende Pflegekräfte bei Ihnen.' },
  { titel: 'Auswählen und starten', text: 'Sie wählen in Ruhe aus, erst danach schließen Sie den Vertrag. Wir übernehmen den Rest, Anreise schon ab 3\u00a0Tagen möglich.' },
]

/** Der Satz zum Mustervertrag als eigene Zeile unter den Schritten (bis 09.11. Teil von Schritt 3). */
export function MustervertragZeile({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[16px] leading-[1.6] text-pm-body ${className}`}>
      Den{' '}
      <a href={MUSTERVERTRAG} className="font-semibold text-pm-ink underline decoration-pm-taupe/40 underline-offset-4">
        Mustervertrag
      </a>{' '}
      können Sie jederzeit vorher lesen.
    </p>
  )
}

/**
 * Die drei Schritte in drei Spalten (ab md), je Spalte Zahl, Titel, Text und darunter das Gerät mit dem Bildschirm zu
 * diesem Schritt, am Handy untereinander; darunter die Zeile zum Mustervertrag. Für die Landingpage-Form der Ortsseiten
 * (24.09.). Die Startseite setzt dieselben Schritte in eine weiße Karte (SoFunktionierts).
 */
export function AblaufSpalten() {
  return (
    <>
      <ol className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
        {ABLAUF_SCHRITTE.map((s, i) => (
          <li key={s.titel} className="flex flex-col">
            <div className="flex gap-5 md:block">
              <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-pm-cocoa text-[20px] font-bold text-white md:h-14 md:w-14">{i + 1}</span>
              <div className="md:mt-5">
                <p className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink">{s.titel}</p>
                {s.text ? <p className="mt-2 text-[16.5px] leading-[1.6] text-pm-body">{s.text}</p> : null}
              </div>
            </div>
            <div className="mt-6 md:mt-auto md:pt-6">
              <AblaufBild schritt={i as 0 | 1 | 2} />
            </div>
          </li>
        ))}
      </ol>
      <MustervertragZeile className="mt-8" />
    </>
  )
}

/**
 * Die drei Schritte untereinander: Zahl im braunen Kreis, Verbindungslinie zum nächsten Schritt, Titel, Text. Für die
 * Textspalte der Vorlagen-Seiten (OrtAblauf, derzeit nirgends eingebunden).
 */
export function AblaufListe({ mitBildern = false }: { mitBildern?: boolean }) {
  return (
    <>
      <ol className="mt-2">
        {ABLAUF_SCHRITTE.map((s, i) => {
          const letzter = i === ABLAUF_SCHRITTE.length - 1
          return (
            <li key={s.titel} className="flex gap-5">
              <div className="flex flex-none flex-col items-center">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-pm-cocoa text-[20px] font-bold text-white md:h-14 md:w-14">
                  {i + 1}
                </span>
                {!letzter && <span aria-hidden="true" className="mt-1.5 w-0.5 flex-1 bg-pm-line" />}
              </div>
              {/* mitBildern: rechts (ab md) bzw. darunter das Gerät mit dem Bildschirm zu diesem Schritt — wie die
                  Partnerseite zu jedem Schritt das Portal zeigt (Martin 24.09.) */}
              <div className={`grid min-w-0 flex-1 gap-5 pt-2 md:pt-3 ${letzter ? '' : 'pb-9'} ${mitBildern ? 'md:grid-cols-[minmax(0,1fr)_236px] md:items-start' : ''}`}>
                <div className="min-w-0">
                  <p className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink">{s.titel}</p>
                  {s.text ? <p className="mt-2 text-[16.5px] leading-[1.6] text-pm-body">{s.text}</p> : null}
                </div>
                {mitBildern && <AblaufBild schritt={i as 0 | 1 | 2} />}
              </div>
            </li>
          )
        })}
      </ol>
      <MustervertragZeile className="mt-6" />
    </>
  )
}
