// Gemeinsamer Baustein für belegte Ratgeber (28.11.2026, Neufassung /kosten, /24-stunden-pflege,
// /24-stunden-pflege-kostenuebernahme nach dem Google-Update vom November).
//
// Inhaltsprüfung `seo-reports/analysen/core-update-2026-11/2-inhaltspruefung.md`: Auf allen Kernseiten standen
// Gesetze und Zahlen ohne verlinkte Quelle, und wer die Seite geschrieben hat und was zuletzt geändert wurde, war
// nirgends zu sehen. Dieser Baustein liefert die hochgestellten Verweise im Text ([3], P1) und den Kasten am Ende.
// Bewusst KEIN „fachlich geprüft von“: Marta Kapcio ist Pflegeberaterin, keine examinierte Pflegefachkraft
// (Martin 28.11.2026), einen Prüfvermerk gibt es nicht.
import type { ReactNode } from 'react'

const VERWEIS = 'font-semibold text-pm-taupe-ink no-underline hover:underline underline-offset-2'
const LINK = 'text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors [overflow-wrap:anywhere]'

/** Hochgestellter Verweis auf eine Quelle im Kasten: <Q n={3} /> → [3], <Q n={[3, 5]} /> → [3, 5] */
export function Q({ n }: { n: number | number[] }) {
  const liste = Array.isArray(n) ? n : [n]
  return (
    <sup className="ml-0.5 text-[0.7em] leading-none">
      [
      {liste.map((z, i) => (
        <span key={z}>
          {i > 0 ? ', ' : null}
          <a href={`#quelle-${z}`} className={VERWEIS} aria-label={`Quelle ${z}`}>
            {z}
          </a>
        </span>
      ))}
      ]
    </sup>
  )
}

/** Hochgestellter Verweis auf eine Angabe von Primundus (Rechner, Mustervertrag): <P n={1} /> → P1 */
export function P({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 text-[0.7em] leading-none">
      <a href={`#angabe-${n}`} className={VERWEIS} aria-label={`Angabe von Primundus ${n}`}>
        P{n}
      </a>
    </sup>
  )
}

export type QuelleEintrag = {
  /** Sichtbarer Name der Quelle, z. B. „§ 37 SGB XI, Pflegegeld für selbst beschaffte Pflegehilfen“ */
  titel: ReactNode
  /** Adresse; ohne href steht nur der Titel (z. B. ein Schreiben ohne öffentliche Seite) */
  href?: string
  /** Kurzer Zusatz hinter dem Titel, z. B. „Herausgeber: vdek, Daten zum 1. Juli 2026“ */
  zusatz?: ReactNode
}

function Eintrag({ id, nummer, e }: { id: string; nummer: string; e: QuelleEintrag }) {
  return (
    <li id={id} className="scroll-mt-[88px] md:scroll-mt-[150px] grid grid-cols-[2.4rem_minmax(0,1fr)] gap-x-2 text-[16px] leading-[1.55] text-pm-body target:bg-pm-shell target:rounded-[8px]">
      <span className="font-semibold text-pm-mute tabular-nums">{nummer}</span>
      <span>
        {e.href ? (
          <a href={e.href} target="_blank" rel="noopener noreferrer" className={LINK}>
            {e.titel}
          </a>
        ) : (
          e.titel
        )}
        {e.zusatz ? <span className="text-pm-mute">. {e.zusatz}</span> : null}
      </span>
    </li>
  )
}

/**
 * Kasten am Seitenende: nummerierte Quellen (Anker quelle-1 …) und, getrennt, die Angaben von Primundus
 * (Anker angabe-1 …). Die Überschrift setzt die Seite selbst (Abschnitt mit eigener H2), damit sie im
 * Inhaltsverzeichnis steht.
 */
export function Quellenkasten({
  einleitung,
  quellen,
  angaben,
  methode,
}: {
  /** Ein Satz oben, z. B. „Alle Links haben wir am Tag der letzten Änderung (oben) geprüft.“ */
  einleitung?: ReactNode
  quellen: QuelleEintrag[]
  /** Angaben aus eigenen Unterlagen (Kostenrechner, Mustervertrag), im Text als P1, P2 … */
  angaben?: QuelleEintrag[]
  /** Absatz „So rechnen wir“ unter den Listen */
  methode?: ReactNode
}) {
  return (
    <div className="rounded-[20px] bg-white shadow-lift p-6 md:p-8 flex flex-col gap-6">
      {einleitung ? <p className="text-[16px] leading-[1.55] text-pm-body">{einleitung}</p> : null}
      <ol className="flex flex-col gap-2.5" aria-label="Quellen">
        {quellen.map((e, i) => (
          <Eintrag key={i} id={`quelle-${i + 1}`} nummer={`${i + 1}`} e={e} />
        ))}
      </ol>
      {angaben?.length ? (
        <div className="border-t border-pm-line pt-6">
          <h3 className="text-[18px] font-extrabold tracking-[-0.01em] text-pm-ink">Angaben von Primundus</h3>
          <ol className="mt-3 flex flex-col gap-2.5" aria-label="Angaben von Primundus">
            {angaben.map((e, i) => (
              <Eintrag key={i} id={`angabe-${i + 1}`} nummer={`P${i + 1}`} e={e} />
            ))}
          </ol>
        </div>
      ) : null}
      {methode ? <div className="border-t border-pm-line pt-6 text-[16px] leading-[1.6] text-pm-body flex flex-col gap-3">{methode}</div> : null}
    </div>
  )
}
