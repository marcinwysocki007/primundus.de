import type { Metadata } from 'next'
import { FAQSection } from '@/components/home/FAQSection'
import { Sicher } from '@/components/Sicher'
import { SchlussAufruf, Stimmen, VertrauensKarten } from '@/components/vertrauen/Vertrauen'
import {
  BekanntAus, HeimVergleich, RundumVersorgt, SoFunktionierts, StartKopf, Voraussetzungen, WasIst,
} from '@/components/start/Startseite'
import { ABSCHNITT, AUGENBRAUE, EINLEITUNG, H2, KNOPF, SPALTE } from '@/components/start/stil'

// Snippet der Startseite. Titel am 23.09.2026 zurueckgenommen.
//
// Am 22.09. stand hier „Polnische Pflegekraefte sofort ansehen | 6x Testsieger" — Martins
// Wortlaut, zeichengenau uebernommen. Am 23.09. hat er klargestellt: „ich wollte polnische
// pflegekraefte nur bei den seite fuer polnische pflegekraefte und nicht die hauptseite."
//
// Er hatte schon am 22.09. nachgefragt, ob das wirklich die Startseite betrifft. Damals wurde
// mit Zahlen dagegen argumentiert, statt es zurueckzunehmen. Das war der Fehler — eine
// Rueckfrage ist keine Einladung zur Verteidigung.
//
// Zurueck auf seinen Wortlaut vom 21.09. Die Beschreibung bleibt, wie sie ist: Sie nennt Polen
// nicht und traegt seine Streichung von „Auswahl vorab" vom 22.09.
//
// Was die Daten dazu sagen, fuer die Akten: Die Startseite zieht 1.198 Testsieger-Impressionen
// (47 Prozent ihrer Nicht-Marken-Sichtbarkeit) gegen 491 Polen-Impressionen (19 Prozent). Die
// Anfrage „24 stunden pflege testsieger" braucht beide Woerter — mit dem Polen-Titel fehlte
// „24-Stunden-Pflege". Die Rueckkehr ist also auch sachlich richtig.
//
// Polen gehoert auf /pflegekraft-aus-polen. Dort steht der Begriff heute in der EINZAHL im
// Titel, obwohl wir in der Mehrzahl auf Position 21,2 stehen und in der Einzahl auf 51,3.
//
// Gemessen (Arial, Titel 20px/580px, Beschreibung 14px/920px):
//   Titel        496 px — 84 px Luft.
//   Beschreibung 751 px — 169 px ungenutzt, bis entschieden ist, was dort steht.
export const metadata: Metadata = {
  title: '24-Stunden-Pflege zuhause | 6× Testsieger | Primundus',
  description: 'Geprüfte, verfügbare Betreuungskräfte und Preis direkt online sehen. Anreise in 3 Tagen möglich – mit Bestpreisgarantie.',
  alternates: {
    canonical: 'https://primundus.de/',
  },
  openGraph: {
    title: '24-Stunden-Pflege zuhause | 6× Testsieger | Primundus',
    description: 'Geprüfte, verfügbare Betreuungskräfte und Preis direkt online sehen. Anreise in 3 Tagen möglich – mit Bestpreisgarantie.',
    url: 'https://primundus.de/',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: '/images/primundus_logo_header.webp' }],
  },
}

// Organization/WebSite kommen zentral aus lib/schema.ts (Root-Layout) —
// hier nur noch das seitenspezifische FAQ-Schema.
// Preise aus der FAQ-Antwort entfernt (23.09.2026). Google zog bei der Suche nach „primundus"
// genau diesen Satz als Beschreibung heran, statt unserer preisfreien Meta-Description.
// data-nosnippet wirkt nur auf sichtbares HTML, nicht auf JSON-LD — deshalb muessen die Zahlen
// hier ganz raus. Die sichtbare Antwort auf der Seite nennt sie unveraendert weiter.
const schemaMarkup = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Was kostet eine 24-Stunden-Pflege ungefähr?",
        "acceptedAnswer": { "@type": "Answer", "text": "Das hängt vom Pflegebedarf ab und davon, wie gut die Betreuungskraft Deutsch spricht. Ihren genauen Preis zeigt der Online-Rechner in 2 Minuten — nach Pflegegeld, Entlastungsbudget und Steuerermäßigung." }
      },
      {
        "@type": "Question",
        "name": "Wie schnell kann eine Betreuungskraft starten?",
        "acceptedAnswer": { "@type": "Answer", "text": "Eine Anreise ist schon in 3 Tagen möglich. Wann genau, richtet sich nach Ihrem Wunschtermin. Ist es dringend, rufen Sie uns an." }
      },
      {
        "@type": "Question",
        "name": "Was passiert, wenn die Betreuungskraft krank wird?",
        "acceptedAnswer": { "@type": "Answer", "text": "Wir stellen schnellstmöglich eine Ersatzkraft. Weil unsere Betreuungskräfte bei uns angestellt sind, können wir kurzfristig umplanen. Der Wechsel kostet nichts extra, es fallen nur die An- und Abreisekosten an." }
      },
      {
        "@type": "Question",
        "name": "Kann ich die Betreuung jederzeit kündigen?",
        "acceptedAnswer": { "@type": "Answer", "text": "Ja, die Betreuung ist täglich kündbar. Es gibt keine Mindestlaufzeit und keine versteckten Gebühren. Sie gehen kein Risiko ein." }
      },
      {
        "@type": "Question",
        "name": "Welche Zuschüsse kann ich von der Pflegekasse erhalten?",
        "acceptedAnswer": { "@type": "Answer", "text": "Je nach Pflegegrad können Sie Verhinderungspflege, Pflegegeld und weitere Leistungen nutzen. In unserer Kalkulation zeigen wir Ihnen genau, welche Zuschüsse Ihnen zustehen und wie sich der Eigenanteil reduziert." }
      },
      {
        "@type": "Question",
        "name": "Sind die Betreuungskräfte qualifiziert?",
        "acceptedAnswer": { "@type": "Answer", "text": "Alle Betreuungskräfte werden von uns persönlich geprüft. Sie verfügen über Erfahrung in der häuslichen Pflege und werden anhand Ihres individuellen Bedarfs ausgewählt." }
      }
    ]
  }
])

/** Wertzelle der Pflegegeld-Tabelle unter 640 px: Beschriftung (data-label = Spaltenkopf) links, Wert rechts in einer Zeile.
 *  Die Beschriftung darf umbrechen, der Wert nicht („3.539 €“ bleibt zusammen). Im data-label steht nach „/“ ein unsichtbares
 *  Leerzeichen (U+200B): WebKit trennt sonst nicht nach dem Schrägstrich, und bei 320 px stieß „…/JAHR“ an den Wert. */
const WERT_HANDY =
  'max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:items-baseline max-sm:gap-x-4 max-sm:px-0 max-sm:pb-0 max-sm:pt-1.5 max-sm:whitespace-nowrap max-sm:before:content-[attr(data-label)] max-sm:before:whitespace-normal max-sm:before:text-left max-sm:before:text-[12px] max-sm:before:font-semibold max-sm:before:uppercase max-sm:before:tracking-wider max-sm:before:text-pm-body/80'

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaMarkup }} />

      {/* 17.09.2026 (Martin): Aufbau wie die Kostenrechner-Landingpage, Bausteine in components/start/Startseite.tsx */}
      <div className="min-h-screen bg-pm-paper">
        <StartKopf />
        <BekanntAus />
        {/* 09.11.2026: ab hier der ruhige Look (components/start/stil.ts) — ruhig: Karten ohne Farbrahmen auf pm-grund,
            nur auf der Startseite (Ortsseiten und /ueber-uns behalten die Rahmen) */}
        <VertrauensKarten ruhig />
        <SoFunktionierts />
        <WasIst />
        <Voraussetzungen />
        <HeimVergleich />
        <RundumVersorgt />

        {/* ── 8. KUNDENSTIMMEN wie im Rechner ─────────────────────────────── */}
        <Stimmen />

        {/* ── 6. WAS KOSTET 24H-PFLEGE? (SEO) ────────────────────────────── */}
        {/* 09.11.2026: dieselbe Kante, Zeile darüber und H2 wie die übrigen Abschnitte; Text und Tabelle bleiben 860 px breit, links */}
        <section className={ABSCHNITT}>
          <div className={SPALTE}>
            <p className={AUGENBRAUE}>Kosten & Finanzierung</p>
            {/* Das Wort zusammenhalten (Text unverändert): ab 360 px ganz „24-Stunden-Pflege?“ in einer Zeile, darunter nur nach
                „24-Stunden-“ trennen, nie nach „24-“ (wie in components/start/Startseite.tsx) */}
            <h2 className={H2}>
              Was kostet <span className="min-[360px]:whitespace-nowrap"><span className="whitespace-nowrap">24-Stunden</span>-Pflege?</span>
            </h2>
            <p className={`${EINLEITUNG} !max-w-article`}>
              Die Kosten für eine 24-Stunden-Betreuung beginnen bei <strong className="text-pm-ink">2.150 € pro Monat</strong>, je nach Pflegebedarf und Qualifikation der Betreuungskraft. Was viele nicht wissen: Die Pflegekasse übernimmt je nach Pflegegrad einen erheblichen Teil. Nach Abzug von Pflegegeld, Entlastungsbudget und Steuerermäßigung liegt der tatsächliche <strong className="text-pm-ink">Eigenanteil bei Pflegegrad 3 ab ca. 923 € monatlich</strong> — und damit häufig deutlich unter den Kosten eines Pflegeheims.
            </p>

            {/* Tabelle Pflegegeld. Unter 640 px je Pflegegrad ein Block statt drei Spalten: Die Tabelle war am Handy 530 px breit,
                der Rahmen 280–350 px, die dritte Spalte nur durch Wischen zu sehen. Dieselbe Tabelle, Werte und Wörter unverändert;
                die Spaltenköpfe stehen am Handy als Beschriftung vor jedem Wert (data-label), der Kopf ist dort ausgeblendet. */}
            <div className="mt-6 max-w-article bg-white rounded-2xl overflow-hidden mb-8">
              <div className="px-5 py-4 border-b border-pm-line">
                <p className="text-[13px] font-bold text-pm-ink uppercase tracking-wide">Pflegegeld 2026 — Zuschuss nach Pflegegrad</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-[14px] max-sm:block">
                  <thead className="max-sm:hidden">
                    <tr className="text-[12px] text-pm-body/80 uppercase tracking-wider border-b border-pm-line">
                      <th className="text-left px-5 py-3 font-semibold">Pflegegrad</th>
                      <th className="text-right px-5 py-3 font-semibold">Pflegegeld/Monat</th>
                      <th className="text-right px-5 py-3 font-semibold">Entlastungsbudget/Jahr</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-pm-line max-sm:block">
                    {[
                      { grad: 'Pflegegrad 1', geld: '—', entlastung: '—' },
                      { grad: 'Pflegegrad 2', geld: '347 €', entlastung: '3.539 €' },
                      { grad: 'Pflegegrad 3', geld: '599 €', entlastung: '3.539 €' },
                      { grad: 'Pflegegrad 4', geld: '800 €', entlastung: '3.539 €' },
                      { grad: 'Pflegegrad 5', geld: '990 €', entlastung: '3.539 €' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-pm-paper transition-colors max-sm:block max-sm:px-5 max-sm:py-3.5">
                        <td className="px-5 py-3 font-medium text-pm-ink whitespace-nowrap max-sm:block max-sm:p-0">{row.grad}</td>
                        <td data-label={'Pflegegeld/\u200BMonat'} className={`px-5 py-3 text-right text-pm-green font-semibold ${WERT_HANDY}`}>{row.geld}</td>
                        <td data-label={'Entlastungsbudget/\u200BJahr'} className={`px-5 py-3 text-right text-pm-green font-semibold ${WERT_HANDY}`}>{row.entlastung}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://kostenrechner.primundus.de/?start=1&src=apex-startseite"
                className={KNOPF}
              >
                Eigenanteil jetzt berechnen
              </a>
              <a
                href="/kosten"
                className="inline-flex items-center justify-center gap-2 min-h-[58px] px-5 sm:px-8 bg-white border border-pm-line hover:border-pm-taupe text-pm-ink font-semibold text-[16px] rounded-2xl transition-colors"
              >
                Alle Finanzierungsmöglichkeiten →
              </a>
            </div>
          </div>
        </section>

        {/* ── 9. RATGEBER-HUB ─────────────────────────────────────────────── */}
        <section className={ABSCHNITT}>
          <div className={SPALTE}>
            <p className={AUGENBRAUE}>Ratgeber & Wissen</p>
            <h2 className={H2}>
              Alles, was Sie wissen müssen
            </h2>
            <p className={`${EINLEITUNG} mb-8`}>
              Von Pflegegraden bis Finanzierung — unsere Ratgeber erklären jeden Schritt verständlich und kostenlos.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: 'Pflegegrade', desc: 'Pflegegrad beantragen, erhöhen und verstehen — alles erklärt.', href: '/pflegegrade', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
                { title: 'Finanzierung', desc: 'Pflegegeld, Entlastungsbetrag, steuerliche Abzüge und mehr.', href: '/finanzierung', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
                { title: 'Organisation', desc: 'Pflegekraft finden, Vertrag aufsetzen, Wechsel organisieren.', href: '/organisation', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
                { title: 'Krankheitsbilder', desc: 'Demenz, Parkinson, Schlaganfall — Pflege je nach Diagnose.', href: '/krankheiten', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
                { title: 'Rechtliches', desc: 'Vollmacht, Betreuungsverfügung, Scheinselbstständigkeit vermeiden.', href: '/rechtliches', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3' },
                { title: 'Alle Ratgeber', desc: 'Die komplette Übersicht aller Themen rund um 24h-Pflege.', href: '/ratgeber', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  className="group bg-white border border-transparent rounded-[20px] p-5 hover:border-pm-taupe transition-colors duration-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-pm-taupe/10 flex items-center justify-center flex-shrink-0 group-hover:bg-pm-taupe/20 transition-colors">
                      <svg className="w-5 h-5 text-pm-taupe" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.75" d={item.icon} />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[15px] font-bold text-pm-ink mb-1 group-hover:text-pm-taupe transition-colors">{item.title}</p>
                      <p className="text-[13px] text-pm-body leading-[1.5]">{item.desc}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── REGIONEN ────────────────────────────────────────────
             20.09.2026: Die Startseite verlinkte keine einzige Ortsseite. Google zeigte sie deshalb selbst für
             Ortsanfragen („altenpflege hamburg" Position 7,6, „polnische pflegekräfte vermittlung münchen" 3,3) — mit
             null Klicks, weil die Startseite die Stadt nicht beantwortet. Martin am 20.09.: „Ortsanfragen sollten zu
             unseren Seiten gehen, auf denen wir diesen Ort verwenden." Dieser Block zeigt auf die Ortsseiten. */}
        <section className={ABSCHNITT}>
          <div className={SPALTE}>
            <p className={AUGENBRAUE}>Regionen</p>
            <h2 className={H2}>
              Betreuung zu Hause in Ihrer Stadt
            </h2>
            {/* 15.10.2026: das vorhandene Wort „24-Stunden-Pflege" verlinkt auf die Themenseite (Text unverändert) */}
            <p className={`${EINLEITUNG} mb-8`}>
              Ob Sie es Altenpflege, Seniorenbetreuung oder{' '}
              <a href="/24-stunden-pflege" className="font-semibold text-pm-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors">24-Stunden-Pflege</a> nennen: Auf den Seiten für Ihre Stadt stehen
              die Preise, die Kassenzuschüsse und die Stadtteile, in denen unsere Betreuungskräfte im Einsatz sind.
            </p>
            <ul className="flex flex-wrap gap-2.5">
              {[
                ['München', '/24h-pflege-muenchen'],
                ['Hamburg', '/24h-pflege-hamburg'],
                ['Berlin', '/24h-pflege-berlin'],
                ['Köln', '/24h-pflege-koeln'],
                ['Frankfurt', '/24h-pflege-frankfurt'],
                ['Stuttgart', '/24h-pflege-stuttgart'],
                ['Düsseldorf', '/24h-pflege-duesseldorf'],
                ['Dortmund', '/24h-pflege-dortmund'],
                ['Essen', '/24h-pflege-essen'],
                ['Bremen', '/24h-pflege-bremen'],
                ['Leipzig', '/24h-pflege-leipzig'],
                ['Dresden', '/24h-pflege-dresden'],
                ['Hannover', '/24h-pflege-hannover'],
                ['Nürnberg', '/24h-pflege-nuernberg'],
              ].map(([ort, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-pm-line bg-white px-4 text-[15.5px] font-semibold text-pm-ink hover:border-pm-taupe hover:text-pm-taupe-ink transition-colors"
                  >
                    {ort}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/regionen"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-white px-4 text-[15.5px] font-semibold text-pm-taupe-ink hover:bg-pm-taupe hover:text-white transition-colors"
                >
                  Alle Orte ansehen
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[15.5px] text-pm-body">
              Unsere Betreuungskräfte kommen aus Polen. Wie Auswahl, Anreise und Wechsel ablaufen, steht auf{' '}
              <a href="/pflegekraft-aus-polen" className="font-semibold text-pm-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors">
                polnische Pflegekräfte: Kosten, Auswahl, Ablauf
              </a>.
            </p>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <Sicher name="FAQ"><FAQSection /></Sicher>

        {/* ── SCHLUSSBAND ─────────────────────────────────────────────────── */}
        <SchlussAufruf src="apex-startseite" bild="team" />

      </div>
    </>
  )
}
