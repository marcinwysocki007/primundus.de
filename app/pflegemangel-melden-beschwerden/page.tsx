import type { Metadata } from 'next'
import { KontaktBand } from '@/components/ArticleCTA'
import {
  StandardUnterzeile,
  Abschnitt, Fragen, Gruppen, Kasten, Liste, Punkte, RatgeberKopf, RatgeberRumpf, Schritte, Text,
} from '@/components/vorlage/Ratgeber'
import { Weiterlesen } from '@/components/Weiterlesen'
import { ArticleProgressBar } from '@/components/ArticleProgressBar'
import { ArticleTOC } from '@/components/ArticleTOC'
import { aktualisiertAm } from '@/lib/lastmod'
import { PERSON_MARTA_ID } from '@/lib/schema'

// 01.10.2026: Ersatz „schnellstmöglich, in der Regel innerhalb von 3 Tagen“ (Mustervertrag § 1 Nr. 4, Martin 01.10.: „ist auch
// richtig“); Krankheitstage ohne Honorar (§ 4 Nr. 6). Raus: „sofort/unverzüglich Ersatz“, „keine Versorgungslücke“,
// „durchgehend gesichert, ohne Lücken“, „unmittelbarer Wechsel“.
// 02.10.2026: Frage „sofort abberufen“ (Martin: „hört sich komisch an“) ersetzt durch die Erreichbarkeit: täglich 8–20 Uhr per
// Telefon, WhatsApp, E-Mail; die Notfallnummer bekommen Kunden nach der Auswahl der Betreuungskraft (Martin 02.10.), sie steht
// bewusst nicht auf der Website. Ton ruhig, „darf nicht so klingen als gäbe es ständig Notfälle“ (Martin 02.10.).
const AKTUALISIERT = aktualisiertAm('pflegemangel-melden-beschwerden', '2. Oktober 2026')

const SECTIONS = [
  { id: 'wann-melden', title: 'Wann eine Beschwerde sinnvoll ist' },
  { id: 'an-wen', title: 'An wen wendet man sich?' },
  { id: 'wie-melden', title: 'Wie eine Beschwerde einreichen' },
  { id: 'heimaufsicht', title: 'Heimaufsicht & MDK' },
  { id: 'faq', title: 'Häufige Fragen' },
]

export const metadata: Metadata = {
  title: 'Pflegemängel melden: an wen Sie sich wenden',
  description: 'Pflegemangel melden: An wen man sich bei Problemen in der Pflege wendet, wie eine Beschwerde eingereicht wird und welche Stellen zuständig sind.',
  alternates: { canonical: 'https://primundus.de/pflegemangel-melden-beschwerden' },
  openGraph: {
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
    title: 'Pflegemängel melden: an wen Sie sich wenden',
    description: 'Probleme in der Pflege melden — welche Stellen zuständig sind und wie man vorgeht.',
    url: 'https://primundus.de/pflegemangel-melden-beschwerden',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'article',
  },
}

const schemaMarkup = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Pflegemängel melden: an wen Sie sich wenden und wie Sie sich beschweren',
    author: { '@id': PERSON_MARTA_ID },
    publisher: { '@type': 'Organization', name: 'Primundus', logo: 'https://primundus.de/images/primundus_logo_header.webp' },
    datePublished: '2026-04-25',
    dateModified: AKTUALISIERT.iso,
    mainEntityOfPage: 'https://primundus.de/pflegemangel-melden-beschwerden',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://primundus.de/' },
      { '@type': 'ListItem', position: 2, name: 'Rechtliches', item: 'https://primundus.de/rechtliches' },
      { '@type': 'ListItem', position: 3, name: 'Pflegemangel melden', item: 'https://primundus.de/pflegemangel-melden-beschwerden' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Wo kann man Pflegemängel melden?',
        acceptedAnswer: { '@type': 'Answer', text: 'Bei Problemen in der häuslichen Pflege: zunächst direkt bei der Pflegeagentur (z.B. Primundus), dann bei der Pflegekasse. Bei Pflegeheimen: Heimaufsicht des zuständigen Bundeslandes und Medizinischer Dienst (MD). Für Beratung: Pflegestützpunkte bieten kostenlose unabhängige Unterstützung.' },
      },
    ],
  },
]

export default function PflegemangelMeldenBeschwerden() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }} />
      <ArticleProgressBar />
      <div className="lg:hidden">
        <ArticleTOC sections={SECTIONS} />
      </div>

      <div className="bg-pm-paper">
        <RatgeberKopf
          pfad={[
            { label: "Startseite", href: "/" },
            { label: "Rechtliches", href: "/rechtliches" },
            { label: "Pflegemangel melden" },
          ]}
          augenbraue="Ratgeber Recht"
          titel="Pflegemängel melden: an wen Sie sich wenden und wie Sie sich beschweren"
          einleitung="Wer Pflegemängel erlebt — schlechte Versorgung, Vernachlässigung, unwürdige Behandlung — hat das Recht etwas dagegen zu tun. Dieser Ratgeber zeigt wann und wie man Beschwerden einreicht, an wen man sich wendet, und welche Stellen in Deutschland zuständig sind."
          aktualisiert={AKTUALISIERT.sichtbar}
          lesezeit="5 Min."
          knopf={{ href: 'https://kostenrechner.primundus.de/?start=1&src=apex-pflegemangel-melden-beschwerden', text: 'Preis & Pflegekräfte ansehen' }}
          knopfOben
          unterzeile={<StandardUnterzeile />}
          einleitungTitel="Sie haben das Recht, sich zu beschweren"
        />

        <RatgeberRumpf abschnitte={SECTIONS}>
          <Abschnitt id="wann-melden" titel="Wann eine Beschwerde sinnvoll ist">
            <Text>
              Nicht jede Unzufriedenheit rechtfertigt sofort eine formelle Beschwerde — manchmal hilft ein direktes Gespräch. Aber in bestimmten Situationen ist schnelles Handeln nötig.
            </Text>
            <Kasten augenbraue="Sofort handeln — akute Gefahr" ton="koralle">
              <Liste punkte={['Körperliche oder psychische Gewalt gegen Pflegebedürftigen', 'Grobe Vernachlässigung (kein Essen, keine Pflege)', 'Medikamentenfehler mit Auswirkungen', 'Freiheitsentzug ohne rechtliche Grundlage']} />
            </Kasten>
            <Kasten augenbraue="Eskalation wenn direktes Gespräch scheitert">
              <Liste punkte={['Wiederholt schlechte Pflege trotz Hinweis', 'Nicht eingehaltene Leistungsvereinbarungen', 'Unzumutbare Wohnverhältnisse der Pflegekraft', 'Abrechnungsprobleme und Intransparenz']} />
            </Kasten>
          </Abschnitt>

          <Abschnitt id="an-wen" titel="An wen wendet man sich?">
            {/* Das Etikett „Erste Anlaufstelle" wird zur Augenbraue des Kastens */}
            <Kasten augenbraue="Erste Anlaufstelle">
              <Gruppen
                gruppen={[
                  { title: 'Primundus (bei häuslicher Pflege)', zusatz: '089 200 000 830 · info@primundus.de', punkte: ['Erste Anlaufstelle bei allen Problemen mit der Betreuungskraft. Primundus spricht mit der Kraft und organisiert, wenn nötig, einen Wechsel. Täglich kündbar.'] },
                ]}
              />
            </Kasten>
            <Gruppen
              gruppen={[
                { title: 'Pflegekasse', zusatz: 'Telefonnummer auf der Versicherungskarte', punkte: ['Wenn ambulante Pflegeleistungen nicht vertragsgemäß erbracht werden. Pflegekasse kann Qualitätsprüfungen veranlassen.'] },
                { title: 'Pflegestützpunkt', zusatz: 'Lokalen Stützpunkt über pflegestuetzpunkte.de finden', punkte: ['Kostenlose unabhängige Beratung bei Problemen in der Pflege — für Betroffene und Angehörige. In allen Bundesländern.'] },
                { title: 'Heimaufsicht (bei Pflegeheim)', zusatz: 'Zuständige Behörde im Bundesland (variiert)', punkte: ['Zuständig für stationäre Pflegeeinrichtungen. Nimmt Beschwerden entgegen, führt unangekündigte Kontrollen durch.'] },
                { title: 'Medizinischer Dienst (MD)', zusatz: 'md-bund.de', punkte: ['Prüft Qualität von Pflegediensten und Pflegeheimen. Kann Beschwerden aufnehmen und Sonderprüfungen veranlassen.'] },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="wie-melden" titel="Wie eine Beschwerde einreichen — Schritt für Schritt">
            <Schritte
              schritte={[
                { title: 'Dokumentieren', desc: 'Vorfälle schriftlich festhalten — Datum, Uhrzeit, was genau passiert ist. Fotos wenn relevant (z.B. Wunden, Wohnzustand). Zeugen notieren.' },
                { title: 'Direktes Gespräch versuchen', desc: 'Bei Primundus: sofort anrufen. Oft lässt sich das Problem schnell lösen — Gespräch mit der Kraft, Wechsel, Nachschulung.' },
                { title: 'Schriftliche Beschwerde', desc: 'Falls Gespräch scheitert: Beschwerde schriftlich einreichen (per E-Mail oder Brief). Sachlich und konkret — was wann passiert ist, welche Abhilfe erwartet wird.' },
                { title: 'Externe Stelle einschalten', desc: 'Bei schwerwiegenden Mängeln oder ausbleibendem Ergebnis: Pflegekasse, Pflegestützpunkt oder Heimaufsicht informieren.' },
                { title: 'Bei akuter Gefahr: sofort', desc: 'Körperliche Gewalt oder akute Vernachlässigung sofort der Polizei melden (110) und Pflegekasse informieren.' },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="heimaufsicht" titel="Heimaufsicht & Medizinischer Dienst">
            <Punkte
              punkte={[
                { title: "Heimaufsicht — zuständig für stationäre Pflege", desc: "Jedes Bundesland hat eine Heimaufsichtsbehörde die Pflegeheime überwacht. Bei Beschwerden über ein Pflegeheim: Heimaufsicht des zuständigen Bundeslandes kontaktieren. Diese kann unangekündigte Kontrollen durchführen und Maßnahmen anordnen." },
                { title: "Medizinischer Dienst (MD) — prüft ambulante und stationäre Pflege", desc: "Der MD prüft regelmäßig Qualität von Pflegeeinrichtungen und ambulanten Diensten. Beschwerden können über md-bund.de eingereicht werden. Bei begründetem Verdacht: Sonderprüfung möglich." },
                { title: "Kostenlose Beratung: Pflegestützpunkt", desc: "Pflegestützpunkte in jedem Bundesland bieten kostenlose, unabhängige Beratung — auch bei Beschwerden und Konflikten. Lokalen Stützpunkt finden: pflegestuetzpunkte.de" },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="faq" titel="Häufige Fragen">
            <Fragen
              fragen={[
                { q: 'Wo kann man Pflegemängel melden?', a: 'Bei häuslicher Pflege: zunächst direkt bei der Agentur (Primundus: 089 200 000 830), dann bei der Pflegekasse. Bei Pflegeheimen: Heimaufsicht des Bundeslandes und Medizinischer Dienst. Für Beratung: Pflegestützpunkt kostenlos und unabhängig.' },
                { q: 'Wie und wann erreiche ich Primundus?', a: 'Täglich von 8 bis 20 Uhr per Telefon unter 089 200 000 830, per WhatsApp unter derselben Nummer oder per E-Mail an info@primundus.de. Am schnellsten geht es per Telefon oder WhatsApp. Sollte außerhalb dieser Zeiten einmal etwas Dringendes sein, gibt es eine Notfallnummer; die bekommen Sie nach der Auswahl Ihrer Betreuungskraft. Muss eine Betreuungskraft ersetzt werden, stellt Primundus schnellstmöglich Ersatz, in der Regel innerhalb von 3 Tagen.' },
                { q: 'Was tun wenn jemand in einem Pflegeheim vernachlässigt wird?', a: 'Vorfälle dokumentieren, mit Heimleitung sprechen. Wenn ohne Ergebnis: Heimaufsicht des Bundeslandes einschalten. Bei akuter Gefahr: Polizei (110) und Pflegekasse informieren.' },
                { q: 'Ist eine Beschwerde beim MD kostenlos?', a: 'Ja — der Medizinische Dienst nimmt Beschwerden kostenlos entgegen. Auch Pflegestützpunkte beraten kostenlos.' },
              ]}
            />
          </Abschnitt>


          <Weiterlesen aktuell="pflegemangel-melden-beschwerden" variante="vorlage" />
        </RatgeberRumpf>

        <KontaktBand />
      </div>
    </>
  )
}
