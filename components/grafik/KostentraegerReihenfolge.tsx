// Grafik G1 der Neufassung /24-stunden-pflege-kostenuebernahme (28.11.2026, Entwurf
// seo-reports/entwuerfe/24-stunden-pflege-kostenuebernahme-2026-11-28.md, Abschnitt „Grafiken“): Wer zahlt in welcher
// Reihenfolge. Vier Stufen untereinander, ab Tablet nach rechts versetzt wie eine Treppe, am Handy eine Spalte. Seitlich an
// Stufe 4 die Klammer zu Kindern und Enkeln. Gebaut wie die Grafiken in Grafik.tsx (weiße Karte, Quelle in der Fußzeile),
// Farben nur aus den pm-Tokens und ohne Grün (Grün steht auf primundus.de nur für „Pflegesituation vervollständigen“).
//
// „Enkel: nie“ steht nur hier; im Fließtext heißt es „Enkel zieht das Sozialamt nicht heran“ (§ 94 Abs. 1 Satz 3 SGB XII
// schließt den Übergang ab dem zweiten Grad aus).
import { GrafikRahmen } from './Grafik'

const ALT =
  'Reihenfolge der Kostenträger bei der 24-Stunden-Pflege: zuerst Pflegekasse, dann Steuer und eigenes Geld, zuletzt das Sozialamt; Kinder zahlen erst über 100.000 € Jahreseinkommen.'

const STUFEN = [
  { name: 'Pflegekasse', was: 'Pflegegeld, Entlastungsbudget, feste Beträge ab Pflegegrad 2', farbe: 'bg-pm-taupe-light', versatz: 'md:ml-0' },
  { name: 'Finanzamt', was: '20 % der Kosten, bis 4.000 € im Jahr', farbe: 'bg-pm-taupe', versatz: 'md:ml-10' },
  { name: 'Eigenes Geld', was: 'Rente, Erspartes über 10.000 € je Person', farbe: 'bg-pm-taupe-deep', versatz: 'md:ml-20' },
  { name: 'Sozialamt', was: 'Hilfe zur Pflege, Einzelfall', farbe: 'bg-pm-cocoa', versatz: 'md:ml-[7.5rem]' },
] as const

export function KostentraegerReihenfolge() {
  return (
    <GrafikRahmen titel="Wer zahlt in welcher Reihenfolge" quelle="Quellen: § 37 und § 42a SGB XI, § 35a EStG, §§ 63b, 90, 94 SGB XII">
      <div role="img" aria-label={ALT}>
        <ol className="grid gap-3" aria-hidden="true">
          {STUFEN.map((s, i) => {
            const letzte = i === STUFEN.length - 1
            return (
              <li key={s.name} className={`${s.versatz} ${letzte ? 'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] md:items-stretch md:gap-4' : 'md:max-w-[26rem]'}`}>
                <div className="flex items-start gap-4 rounded-[14px] border border-pm-line-soft bg-pm-paper p-4">
                  <span className={`flex h-8 w-8 flex-none items-center justify-center rounded-full text-[14px] font-bold text-white ${s.farbe}`}>{i + 1}</span>
                  <div className="min-w-0">
                    <p className="text-[17px] font-bold leading-[1.3] text-pm-ink">{s.name}</p>
                    <p className="mt-1 text-[15px] leading-[1.5] text-pm-body">{s.was}</p>
                  </div>
                </div>
                {letzte ? (
                  // Klammer: am Handy unter Stufe 4, ab Tablet rechts daneben, mit einer Linie wie eine geschweifte Klammer
                  <div className="mt-3 flex items-stretch gap-3 md:mt-0">
                    <span className="w-2.5 flex-none rounded-l-[8px] border-y-2 border-l-2 border-pm-taupe" />
                    <p className="self-center text-[15px] leading-[1.5] text-pm-body">
                      <strong className="font-semibold text-pm-ink">Kinder:</strong> erst über 100.000 € Jahreseinkommen.{' '}
                      <strong className="font-semibold text-pm-ink">Enkel:</strong> nie.
                    </p>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ol>
      </div>
    </GrafikRahmen>
  )
}
