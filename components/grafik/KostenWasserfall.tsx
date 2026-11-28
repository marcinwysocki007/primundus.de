// Beispielrechnung als Wasserfall (28.11.2026, Neufassung /kosten): vom Monatspreis Posten für Posten zum Betrag, den die
// Familie selbst zahlt. Ersetzt auf /kosten die Tabelle „Beispiel: eine Person, Pflegegrad 3“.
//
// Jede Zeile ist ein Listeneintrag mit Posten und Betrag als Text; die Balken sind nur Bild (aria-hidden). Vorleser und
// Suchmaschinen lesen so dieselben Zahlen wie die Grafik, ohne dass sie doppelt dastehen. Farben nur aus den pm-Tokens,
// kein Grün: Grundpreis dunkel, Abzüge hell, Rest koralle wie „Selbst zu tragen“ in KostenAufteilung.
import type { ReactNode } from 'react'

export type WasserfallZeile = {
  /** Posten, darf hochgestellte Verweise enthalten (<Q />, <P />) */
  posten: ReactNode
  /** Betrag in Euro, positiv; bei Abzügen der abgezogene Betrag */
  betrag: number
  /** Sichtbarer Betrag, z. B. „ab 2.150 €“, „− 599 €“, „ab ca. 923 €“ */
  text: string
  art: 'preis' | 'abzug' | 'rest'
}

const PROZENT = (wert: number, von: number) => `${Math.max(0, Math.min(100, (wert / von) * 100))}%`

export function KostenWasserfall({
  zeilen,
  kopf,
  fuss,
  label,
}: {
  zeilen: WasserfallZeile[]
  /** Spaltenköpfe über der Liste, z. B. ['Posten', 'im Monat'] */
  kopf?: [string, string]
  fuss?: ReactNode
  /** Name der Grafik für Vorleser */
  label: string
}) {
  const preis = zeilen.find((z) => z.art === 'preis')
  const rest = zeilen.find((z) => z.art === 'rest')
  if (!preis || !rest) throw new Error('KostenWasserfall: Es braucht eine Zeile „preis“ und eine Zeile „rest“.')
  const abzuege = zeilen.filter((z) => z.art === 'abzug').reduce((s, z) => s + z.betrag, 0)
  // Rechnung muss aufgehen, sonst bricht der Build ab, statt eine falsche Grafik zu zeigen
  if (preis.betrag - abzuege !== rest.betrag) {
    throw new Error(`KostenWasserfall: ${preis.betrag} − ${abzuege} ergibt nicht ${rest.betrag}.`)
  }

  let stand = preis.betrag
  const balken = zeilen.map((z) => {
    if (z.art === 'preis') return { bleibt: 0, teil: z.betrag, links: 0 }
    if (z.art === 'rest') return { bleibt: 0, teil: z.betrag, links: 0 }
    stand -= z.betrag
    return { bleibt: stand, teil: z.betrag, links: stand }
  })

  return (
    <figure aria-label={label} className="rounded-[20px] bg-white p-6 shadow-lift md:p-8">
      {kopf ? (
        <div aria-hidden="true" className="flex items-baseline justify-between gap-4 border-b border-pm-line pb-3 text-[13px] font-semibold text-pm-mute">
          <span>{kopf[0]}</span>
          <span>{kopf[1]}</span>
        </div>
      ) : null}
      <ul className={`grid gap-5 ${kopf ? 'mt-5' : ''}`}>
        {zeilen.map((z, i) => {
          const b = balken[i]
          const istRest = z.art === 'rest'
          return (
            <li key={i} className={istRest ? 'border-t border-pm-line pt-5' : undefined}>
              <div className="flex items-baseline justify-between gap-4">
                <span className={`min-w-0 text-[15.5px] leading-[1.4] sm:text-[16px] ${istRest ? 'font-bold text-pm-ink' : 'font-semibold text-pm-ink'}`}>{z.posten}</span>
                <span
                  className={`whitespace-nowrap [font-variant-numeric:tabular-nums] ${istRest ? 'text-[19px] font-extrabold tracking-[-0.01em] text-pm-coral-ink' : z.art === 'abzug' ? 'text-[16px] font-semibold text-pm-body' : 'text-[16px] font-bold text-pm-ink'}`}
                >
                  {z.text}
                </span>
              </div>
              <div aria-hidden="true" className="relative mt-2 h-6 w-full sm:h-7">
                {z.art === 'abzug' ? (
                  <>
                    {/* was nach diesem Posten noch bleibt */}
                    <span className="absolute inset-y-0 left-0 rounded-l-[8px] bg-pm-line" style={{ width: PROZENT(b.bleibt, preis.betrag) }} />
                    {/* der abgezogene Posten, an der Stelle, an der er vom Preis abgeht */}
                    <span className="absolute inset-y-0 rounded-r-[8px] bg-pm-taupe-light" style={{ left: PROZENT(b.links, preis.betrag), width: PROZENT(b.teil, preis.betrag) }} />
                  </>
                ) : (
                  <span
                    className={`absolute inset-y-0 left-0 rounded-[8px] ${istRest ? 'bg-pm-coral' : 'bg-pm-taupe-ink'}`}
                    style={{ width: PROZENT(b.teil, preis.betrag) }}
                  />
                )}
              </div>
            </li>
          )
        })}
      </ul>
      {fuss ? <p className="mt-5 text-[14px] leading-[1.5] text-pm-mute">{fuss}</p> : null}
    </figure>
  )
}
