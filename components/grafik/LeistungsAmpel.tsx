// Grafik G1 „Leistungsampel“ für /24-stunden-pflege (Neufassung 28.11.2026, Entwurf
// seo-reports/entwuerfe/24-stunden-pflege-2026-11-28.md, Abschnitt „Grafiken“).
//
// Vier Karten, ab md 2 × 2, am Handy untereinander. Inhalt nur aus Anlage 2 (Leistungsumfang) und § 1 des
// Mustervertrags, Behandlungspflege nach § 37 SGB V. Wortlaut der Karten wie im Entwurf.
//
// Farben: Der Entwurf nennt Grün, Gelb, Rot. Grün ist auf primundus.de dem Knopf „Pflegesituation vervollständigen“
// vorbehalten (Memory gruen-nur-knoepfe-keine-verfuegbarkeit), deshalb steht für „übernimmt sie“ Taupe, für „nach
// Absprache“ Gold und für „übernimmt sie nicht“ Koralle. Farben nur als Streifen und Punkt, der Text bleibt dunkel.
import { GrafikRahmen } from '@/components/grafik/Grafik'

type Stufe = 'ja' | 'absprache' | 'nein'

const KARTEN: { titel: string; stufe: Stufe; punkte: string[] }[] = [
  {
    titel: 'Haushalt und Alltag',
    stufe: 'ja',
    punkte: ['Kochen, Einkaufen, Spülen, Wäsche', 'Ordnung in den Räumen, die Ihr Angehöriger nutzt', 'Spaziergänge, Gespräche, Spiele', 'Haustiere und Zimmerpflanzen'],
  },
  {
    titel: 'Grundpflege',
    stufe: 'ja',
    punkte: ['Waschen, Duschen, Rasieren, Zahn- und Hautpflege', 'Hilfe beim Essen und Trinken', 'Aufstehen, Zubettgehen, An- und Auskleiden, Treppensteigen', 'Begleitung zu Arztbesuchen'],
  },
  {
    titel: 'Nach Absprache',
    stufe: 'absprache',
    punkte: ['Hilfe in der Nacht, regelmäßig nur mit Ausgleich', 'Autofahrten, wenn sie einen Führerschein hat', 'an Medikamente erinnern'],
  },
  {
    titel: 'Übernimmt sie nicht',
    stufe: 'nein',
    punkte: ['Spritzen, Insulin, Wundversorgung, Verbände', 'Medikamente nach ärztlicher Anordnung stellen oder geben', 'Fenster putzen, Garage, Heizraum, Nebengebäude', 'Aufsicht ohne Pause'],
  },
]

const STREIFEN: Record<Stufe, string> = { ja: 'bg-pm-taupe', absprache: 'bg-pm-gold', nein: 'bg-pm-coral' }

export function LeistungsAmpel() {
  return (
    <GrafikRahmen
      titel="Was die Betreuungskraft übernimmt"
      quelle="Mustervertrag Primundus, Anlage 2 (Leistungsumfang): Haushalt zeitlich überwiegend, Grundpflege dazu, Behandlungspflege ausgeschlossen. Behandlungspflege: § 37 SGB V."
    >
      <div
        role="group"
        aria-label="Was die Betreuungskraft übernimmt: Haushalt, Alltag und Grundpflege. Nach Absprache: Hilfe in der Nacht, Autofahrten, Erinnern an Medikamente. Nicht: Spritzen, Wundversorgung, Verbände, Medikamente stellen, Fenster putzen, Aufsicht ohne Pause."
        className="grid gap-4 md:grid-cols-2"
      >
        {KARTEN.map((k) => (
          <div key={k.titel} className="overflow-hidden rounded-[16px] border border-pm-line bg-pm-paper">
            <span aria-hidden="true" className={`block h-1.5 w-full ${STREIFEN[k.stufe]}`} />
            <div className="p-5">
              <p className="flex items-center gap-2.5 text-[17px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink">
                <span aria-hidden="true" className={`h-3 w-3 flex-none rounded-full ${STREIFEN[k.stufe]}`} />
                {k.titel}
              </p>
              <ul className="mt-3 grid gap-2">
                {k.punkte.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[15.5px] leading-[1.5] text-pm-body">
                    <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-pm-mute" />
                    <span className="min-w-0">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </GrafikRahmen>
  )
}
