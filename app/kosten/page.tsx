import type { Metadata } from 'next'
import Image from 'next/image'
import { KontaktBand } from '@/components/ArticleCTA'
import {
  Abschnitt, Fragen, Gruppen, HakenListe, Kasten, Liste, MehrDazu, RatgeberKopf, StandardUnterzeile, RatgeberRumpf, RechnerKasten, Text, Zwischentitel, zusammenhalten,
} from '@/components/vorlage/Ratgeber'
import { P, Q, Quellenkasten, type QuelleEintrag } from '@/components/vorlage/Quellen'
import { HeimVsZuhause, KostenAufteilung, Preisfaktoren } from '@/components/grafik/Grafik'
import { KostenWasserfall } from '@/components/grafik/KostenWasserfall'
import { GARANTIE, Stimmen } from '@/components/vertrauen/Vertrauen'
import { ArticleProgressBar } from '@/components/ArticleProgressBar'
import { ArticleTOC } from '@/components/ArticleTOC'
import { aktualisiertAm } from '@/lib/lastmod'
import { PERSON_MARTA_ID } from '@/lib/schema'

// Kernseite Kosten. Neufassung 28.11.2026 nach dem Google-Update vom November (Entwurf
// seo-reports/entwuerfe/kosten-2026-11-28.md, Prüfrunden 1 bis 3 eingearbeitet): Antwort in der Unterzeile, Autorzeile
// mit Marta Kapcio und Änderungsnotiz, Vergleich mit Pflegedienst, Tagespflege, Kurzzeitpflege und Heim (zwei Drittel der
// Suchen, die auf /kosten landen, fragen danach), Kosten-Checkliste mit Fristen, drei Kundenstimmen zum Thema Kosten,
// Quellenkasten mit 24 verlinkten Quellen und den Angaben von Primundus (P1 bis P5).
//
// Vorher (20.09.2026): ausgebaut mit Search Console, Keyword-Planer, Google-Fragen und den Seiten auf Platz 1 bis 5.
// Grundpreis 2.150 € aus der Preiskonfiguration des Kostenrechners; die Aufschläge stehen dort, nicht hier (Preisregel).
// Eigenanteil = Preis − Pflegegeld − Entlastungsbudget/12 − Steuerermäßigung (Martin 14.09.); Entlastungsbetrag (131 €)
// nie abziehen; Kost und Logis nicht beziffern; An- und Abreise 125 € je Fahrt, Wechseltag für beide Kräfte, neun
// Feiertage doppelt, Krankheitstage nicht berechnet (Mustervertrag).
//
// Preisregel seit 25.09.2026 (Martin: „Eine Beispielrechnung ist ok, aber die ganze Bewegung der Kosten exakt zu beziffern
// ist zu viel“): Genannt wird EIN Preis, der Grundpreis ab 2.150 €, dazu EINE Beispielrechnung (Pflegegrad 3) und die
// Eigenanteile beim Grundpreis je Pflegegrad 2 bis 4 (Grafik KostenAufteilung). Alles, was den Preis bewegt, wird benannt
// und gewichtet, aber nicht beziffert; den Betrag zeigt der Rechner. Zuschüsse bleiben exakt, das sind Gesetzeszahlen.
//
// Ein Datum auf der Seite: AKTUALISIERT (Autorzeile und Abrufdatum der Quellen). Die Grafiken laufen hier ohne
// „Stand September 2026“ (stand={false}); das Datenjahr der vdek-Zahl (1. Juli 2026) beschreibt die Quelle.

const AKTUALISIERT = aktualisiertAm('kosten', '11. Dezember 2026')
const RECHNER = 'https://kostenrechner.primundus.de/?start=1&src=apex-kosten'
const MUSTERVERTRAG = 'https://kundenportal.primundus.de/primundus-mustervertrag.pdf'
const CHECKLISTE_PDF = '/downloads/kosten-checkliste-24-stunden-pflege.pdf'
const H1 = '24-Stunden-Pflege Kosten 2026: was Sie zahlen und was Pflegekasse und Finanzamt übernehmen'

const SECTIONS = [
  { id: 'preis', title: 'Preis im Monat' },
  { id: 'vergleich', title: 'Pflegedienst, Tagespflege, Heim' },
  { id: 'faktoren', title: 'Was den Preis verändert' },
  { id: 'dazu', title: 'Was dazukommt' },
  { id: 'wer-zahlt', title: 'Wer was bezahlt' },
  { id: 'anbieter', title: 'Andere Anbieter' },
  { id: 'checkliste', title: 'Kosten-Checkliste' },
  { id: 'faq', title: 'Häufige Fragen' },
  { id: 'quellen', title: 'Quellen' },
]

// Ohne Preis im Snippet (Regel vom 23.09.2026, Wächter check-snippets), solange Martin über den Preis im Titel nicht
// entschieden hat (Entwurf, Offene Fakten 2). Hauptfassung des Entwurfs mit Preis im Titel und Eigenanteil in der
// Beschreibung: siehe seo-reports/entwuerfe/kosten-2026-11-28.md, Abschnitt „Titel und Beschreibung“. Die Ausweich-
// Beschreibung des Entwurfs endet dort auf „…, mit Quellen.“ und misst 976 px (Grenze 920, check-snippets); ohne die
// letzten zwei Wörter 898 px.
export const metadata: Metadata = {
  title: '24-Stunden-Pflege Kosten 2026: was nach Zuschüssen bleibt',
  description:
    'Was 24-Stunden-Pflege kostet, was Pflegekasse und Finanzamt übernehmen und was Heim, Pflegedienst und Tagespflege im Vergleich kosten.',
  alternates: { canonical: 'https://primundus.de/kosten' },
  openGraph: {
    title: '24-Stunden-Pflege Kosten 2026: was nach Zuschüssen bleibt',
    description: 'Was 24-Stunden-Pflege kostet, was Pflegekasse und Finanzamt übernehmen und was Heim, Pflegedienst und Tagespflege im Vergleich kosten.',
    url: 'https://primundus.de/kosten',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'article',
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
  },
}

// Sichtbare Fragen = Daten für Google (eine Quelle). Der Link an Frage 2 hängt an einem Wort der Antwort, der Text bleibt
// zeichengleich mit dem Schema.
const FRAGEN = [
  {
    q: 'Was kostet eine 24-Stunden-Pflegekraft im Monat?',
    a: 'Bei Primundus ab 2.150 € im Monat für eine Person, in ganz Deutschland gleich. Der Preis gilt, wenn Ihr Angehöriger allein oder mit Rollator geht, nachts keine Hilfe braucht und Sie keine besonderen Wünsche an die Betreuungskraft haben. Dazu kommen 125 € je Fahrt für An- und Abreise. Nach Pflegegeld, Entlastungsbudget und Steuerermäßigung bleiben bei Pflegegrad 3 ab ca. 923 € im Monat.',
  },
  {
    q: 'Was kostet eine polnische Pflegekraft?',
    a: 'Bei Primundus ab 2.150 € im Monat. Unsere Betreuungskräfte kommen aus Polen, sind bei uns angestellt und in Polen sozialversichert. Lohn, Steuern und Sozialabgaben sind im Preis enthalten, Sie werden nicht Arbeitgeber. Eine Vermittlungsgebühr gibt es nicht. Sie stellen Zimmer und Verpflegung, An- und Abreise kosten 125 € je Fahrt.',
    link: { wort: 'aus Polen', href: '/pflegekraft-aus-polen' },
  },
  {
    q: 'Zahlen Krankenkasse oder Sozialamt die 24-Stunden-Pflege?',
    a: 'Die Krankenkasse nicht, das Sozialamt nur im Einzelfall. Die Krankenkasse zahlt Behandlungspflege, die der Arzt verordnet, etwa Spritzen oder Verbände durch einen Pflegedienst. Für die Betreuung ist die Pflegekasse zuständig, mit Pflegegeld und Entlastungsbudget. Reichen Rente und Vermögen nicht, kann das Sozialamt Hilfe zur Pflege leisten. Kinder zieht es nur heran, wenn ihr jährliches Gesamteinkommen über 100.000 € liegt.',
  },
  {
    q: 'Wie viel Geld gibt es 2026 für die Verhinderungspflege?',
    a: 'Bis zu 3.539 € im Jahr ab Pflegegrad 2, gemeinsam mit der Kurzzeitpflege. Pflegen nahe Verwandte oder Mitbewohner ersatzweise, ohne damit Geld zu verdienen, zahlt die Kasse in der Regel höchstens das Doppelte des Pflegegeldes, bei Pflegegrad 3 also 1.198 €. Für eine Betreuungskraft, die beruflich bei Ihnen arbeitet, gilt der volle Betrag. Die Rechnungen reichen Sie bis Ende des folgenden Jahres ein.',
  },
  {
    q: 'Wie hoch ist das Budget für die Tagespflege?',
    a: 'Die Pflegekasse zahlt im Monat bis 721 € bei Pflegegrad 2, 1.357 € bei Pflegegrad 3, 1.685 € bei Pflegegrad 4 und 2.085 € bei Pflegegrad 5. Das Geld kommt zum Pflegegeld dazu und wird nicht angerechnet. Es deckt Pflege, Betreuung und die Fahrt. Unterkunft, Verpflegung und Investitionskosten zahlen Sie selbst; dafür können Sie den Entlastungsbetrag von 131 € einsetzen.',
  },
  {
    q: 'Was kostet ein Pflegedienst, und was zahlt die Pflegekasse?',
    a: 'Das hängt vom Dienst und von den Einsätzen ab, denn jeder Pflegedienst vereinbart seine Preise mit den Pflegekassen. Die Kasse zahlt als Sachleistung im Monat bis 796 € bei Pflegegrad 2, 1.497 € bei Pflegegrad 3, 1.859 € bei Pflegegrad 4 und 2.299 € bei Pflegegrad 5. Was darüber liegt, zahlen Sie selbst. Die Preise der Dienste in Ihrer Gegend stehen in der Leistungs- und Preisvergleichsliste Ihrer Pflegekasse.',
  },
  {
    q: 'Was zahlt die Pflegekasse bei der Kurzzeitpflege?',
    a: 'Bis zu 3.539 € im Jahr für Pflege und Betreuung, für höchstens acht Wochen, ab Pflegegrad 2. Das Geld stammt aus demselben Jahresbetrag wie die Verhinderungspflege. Unterkunft, Verpflegung und Investitionskosten zahlen Sie selbst, dafür können Sie den Entlastungsbetrag von 131 € im Monat einsetzen.',
  },
  {
    q: 'Was kostet CariFair, die 24-Stunden-Betreuung des Caritasverbands für das Erzbistum Paderborn?',
    a: 'Laut Caritasverband für das Erzbistum Paderborn zahlen Familien im Monat 2.730 € Bruttogehalt, etwa 600 € Arbeitgeberanteil zur Sozialversicherung und 170 € für die Begleitung, im ersten Monat 665 €. Dazu kommen Fahrtkosten und die Unfallversicherung. Bei CariFair sind Sie selbst Arbeitgeber und schließen den Arbeitsvertrag mit der Betreuungskraft.',
  },
]

// Quellenkasten: Nummer = Position in der Liste (quelle-1 …), im Text als <Q n={…} />. Alle am Tag von AKTUALISIERT
// abgerufen; vor dem Livegang alle Links neu öffnen und das Datum oben auf den Tag des Livegangs setzen.
const QUELLEN: QuelleEintrag[] = [
  { titel: '§ 37 SGB XI, Pflegegeld (Beträge, Beratung im Halbjahr, Kürzung)', href: 'https://www.gesetze-im-internet.de/sgb_11/__37.html' },
  { titel: '§ 39 SGB XI, Verhinderungspflege (acht Wochen, kein Antrag vorab, Erstattung bis Ende des Folgejahres, Ersatzpflege durch Verwandte)', href: 'https://www.gesetze-im-internet.de/sgb_11/__39.html' },
  { titel: '§ 42a SGB XI, Gemeinsamer Jahresbetrag 3.539 €', href: 'https://www.gesetze-im-internet.de/sgb_11/__42a.html' },
  { titel: '§ 36 SGB XI, Pflegesachleistung (796 / 1.497 / 1.859 / 2.299 €)', href: 'https://www.gesetze-im-internet.de/sgb_11/__36.html' },
  { titel: '§ 41 SGB XI, Tages- und Nachtpflege (ohne Anrechnung auf das Pflegegeld, Fahrt inbegriffen)', href: 'https://www.gesetze-im-internet.de/sgb_11/__41.html' },
  { titel: '§ 42 SGB XI, Kurzzeitpflege (acht Wochen, bis zum Gemeinsamen Jahresbetrag)', href: 'https://www.gesetze-im-internet.de/sgb_11/__42.html' },
  { titel: '§ 45b SGB XI, Entlastungsbetrag 131 €', href: 'https://www.gesetze-im-internet.de/sgb_11/__45b.html' },
  { titel: '§ 7 Abs. 3 SGB XI, Leistungs- und Preisvergleichsliste der Pflegekasse', href: 'https://www.gesetze-im-internet.de/sgb_11/__7.html' },
  { titel: '§ 82 SGB XI, Unterkunft, Verpflegung und Investitionskosten in Einrichtungen', href: 'https://www.gesetze-im-internet.de/sgb_11/__82.html' },
  { titel: '§ 35a EStG, Steuerermäßigung (20 %, höchstens 4.000 €, Rechnung und Zahlung aufs Konto, Haushalt der gepflegten Person)', href: 'https://www.gesetze-im-internet.de/estg/__35a.html' },
  { titel: '§ 37 SGB V, häusliche Krankenpflege (Behandlungspflege)', href: 'https://www.gesetze-im-internet.de/sgb_5/__37.html' },
  { titel: '§ 37c SGB V, außerklinische Intensivpflege (Verordnung, Zuzahlung für 28 Tage)', href: 'https://www.gesetze-im-internet.de/sgb_5/__37c.html' },
  { titel: '§ 94 Abs. 1a SGB XII, Jahreseinkommensgrenze 100.000 € für Kinder', href: 'https://www.gesetze-im-internet.de/sgb_12/__94.html' },
  {
    titel: 'Bundesministerium für Gesundheit, Leistungsansprüche der Versicherten im Jahr 2026 an die Pflegeversicherung im Kurzüberblick (PDF; Heim 1.319 € und Leistungszuschläge, Tagespflege 721 / 1.357 / 1.685 / 2.085 €, Pflegehilfsmittel 42 €, Wohnumfeld 4.180 €, Verhinderungspflege durch Angehörige 1.198 € bei PG 3)',
    href: 'https://www.bundesgesundheitsministerium.de/fileadmin/Dateien/3_Downloads/P/Pflegeversicherung_Leistungsbeitraege/Uebersicht_Leistungsbetraege_2026.pdf',
  },
  {
    titel: 'Verband der Ersatzkassen (vdek), Pressemitteilung zu den Eigenanteilen im Pflegeheim, Daten zum 1. Juli 2026 (3.364 €, davon 1.775 € Pflege und Ausbildung, 1.068 € Unterkunft und Verpflegung, 521 € Investitionskosten)',
    href: 'https://www.vdek.com/presse/pressemitteilungen/2026/stationaere-pflege-eigenanteile-juli-2026.html',
  },
  {
    titel: 'Caritasverband für das Erzbistum Paderborn, CariFair: Unterstützung finden (Kosten für Familien)',
    href: 'https://www.caritas-paderborn.de/beraten-helfen/alter-pflege/carifair/unterstuetzung-finden-hilfe-durch-carifair/unterstuetzung-finden-hilfe-durch-carifair',
  },
  { titel: 'Landesamt für Pflege Bayern, Landespflegegeld (500 € je Pflegegeldjahr ab PG 2)', href: 'https://www.lfp.bayern.de/landespflegegeld/' },
  { titel: '§ 89 SGB XI, Vergütung ambulanter Pflegedienste, für jeden Dienst gesondert vereinbart', href: 'https://www.gesetze-im-internet.de/sgb_11/__89.html' },
  { titel: '§ 33 SGB XI, Leistungen ab dem Monat des Antrags', href: 'https://www.gesetze-im-internet.de/sgb_11/__33.html' },
  { titel: '§ 18c SGB XI, Entscheidung binnen 25 Arbeitstagen', href: 'https://www.gesetze-im-internet.de/sgb_11/__18c.html' },
  { titel: '§ 84 SGG, Widerspruch binnen eines Monats', href: 'https://www.gesetze-im-internet.de/sgg/__84.html' },
  { titel: '§ 38 SGB XI, Kombinationsleistung (Pflegegeld sinkt anteilig)', href: 'https://www.gesetze-im-internet.de/sgb_11/__38.html' },
  { titel: '§ 23 SGB XI, private Pflegepflichtversicherung mit gleichwertigen Leistungen', href: 'https://www.gesetze-im-internet.de/sgb_11/__23.html' },
  {
    titel: 'Bundesministerium der Finanzen, Anwendungsschreiben zu § 35a EStG vom 09.11.2016 (BStBl I 2016, 1213), Rz. 13 (Steuerermäßigung auch für andere Personen, die die Pflege im Haushalt der gepflegten Person bezahlen) Rz. 42 (zweckgebundene Leistungen der Pflegeversicherung anrechnen, Pflegegeld nicht) und Rz. 43 mit Beispiel 6 (ein Sohn bezahlt die Pflege seiner Mutter), veröffentlicht vom Finanzministerium Mecklenburg-Vorpommern',
    href: 'https://www.steuerportal-mv.de/static/Regierungsportal/Finanzministerium/Steuerportal/Dateien/Downloads/Anwendungsschreiben_zu_35a_EStG,_09.11.2016.pdf',
  },
]

const QUELLE = 'text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors'
// Wie die Links im Quellenkasten, für die internen Angaben (ohne neuen Tab)
const ANGABE = 'text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors [overflow-wrap:anywhere]'
// Bestpreisgarantie-Link wie überall (Vertrauen.tsx): der einzige grüne Link der Seite
const GARANTIE_LINK = 'font-semibold text-pm-green-deep underline decoration-pm-green/40 underline-offset-4 hover:decoration-pm-green-deep'

// Angaben aus eigenen Unterlagen, im Text als <P n={…} />
const ANGABEN: QuelleEintrag[] = [
  { titel: 'Grundpreis ab 2.150 €, Preisfaktoren und Deutsch-Stufen: Preiskonfiguration und Fragen unseres Kostenrechners', href: RECHNER },
  { titel: 'Tagessatz, 125 € je Fahrt, neun Feiertage, Wechseltag, Krankheitstage, Ersatz, Zimmer, Arbeitszeit und freie Zeit (§ 1 Nr. 9): Mustervertrag (PDF)', href: MUSTERVERTRAG },
  { titel: <a href="/anbieter-vergleich" className={ANGABE}>Einstiegspreise anderer Anbieter mit Quelle und Stand</a> },
  { titel: <a href="/erfahrungen" className={ANGABE}>Kundenstimmen im Wortlaut mit Herkunft</a> },
  { titel: 'Bestpreisgarantie mit allen Bedingungen', href: GARANTIE },
]

// Drei Stimmen zum Thema Kosten, alle „Direkt an Primundus“ (lib/bewertungen-direkt.ts), Wortlaut aus der Quelle
const STIMMEN_IDS = ['k-20251029-rainer', 'k-20260420-torsten', 'k-20251123-margret']

// Alte Abschnitts-ids der Fassung vom 27.10.2026, die es nicht mehr gibt: als unsichtbare Sprungmarke am passenden neuen
// Abschnitt, damit Links von außen (Anzeigen, Lesezeichen, KI-Antworten) weiter an die richtige Stelle springen.
function Anker({ id }: { id: string }) {
  return <span id={id} aria-hidden className="block scroll-mt-[88px] md:scroll-mt-[150px]" />
}

const schemaMarkup = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: H1,
    author: { '@id': PERSON_MARTA_ID },
    publisher: { '@type': 'Organization', name: 'Primundus', logo: 'https://primundus.de/images/primundus_logo_header.webp' },
    datePublished: '2026-01-15',
    dateModified: AKTUALISIERT.iso,
    mainEntityOfPage: 'https://primundus.de/kosten',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://primundus.de/' },
      { '@type': 'ListItem', position: 2, name: '24-Stunden-Pflege', item: 'https://primundus.de/24-stunden-pflege' },
      { '@type': 'ListItem', position: 3, name: 'Kosten', item: 'https://primundus.de/kosten' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAGEN.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

function Etikett({ children }: { children: string }) {
  return <strong className="font-semibold text-pm-ink">{children}</strong>
}

export default function Kosten() {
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
            { label: 'Startseite', href: '/' },
            { label: '24-Stunden-Pflege', href: '/24-stunden-pflege' },
            { label: 'Kosten' },
          ]}
          augenbraue="Kosten 2026"
          titel={H1}
          knopf={{ href: RECHNER, text: 'Preis & Pflegekräfte ansehen' }}
          knopfOben
          // 28.11.2026: Rechner-Zeile über dem Knopf wie bisher (Martin 23.09.: kein Preis im ersten Absatz, Knopf direkt
          // unter der H1); die Antwort mit dem Preis steht darunter, Wortlaut unverändert.
          unterzeile={<StandardUnterzeile />}
          einleitungTitel="Was kostet 24-Stunden-Pflege?"
          einleitung={
            <>
              Bei Primundus kostet die 24-Stunden-Pflege ab 2.150 € im Monat. Bei Pflegegrad 3 zahlen Sie nach Pflegegeld,
              Entlastungsbudget und Steuerermäßigung ab ca. 923 € selbst. Ihren eigenen Preis sehen Sie in 2 Minuten, die
              Anreise ist <span className="whitespace-nowrap">in 3 Tagen möglich.</span>
            </>
          }
          aktualisiert={AKTUALISIERT.sichtbar}
          lesezeit="10 Min."
          autor={{
            geaendert: 'Vergleich mit Pflegedienst, Tagespflege, Kurzzeitpflege und Heim ergänzt',
            verweis: { href: '#quellen', text: 'So rechnen wir' },
          }}
          blickVerweise={[
            // Zeile wie im Entwurf, das Sprungziel („› Preis“) steht dahinter
            { href: '#preis', titel: 'Monatspreis ab 2.150 € für eine Person, in ganz Deutschland gleich', text: 'Preis' },
            { href: '#beispielrechnung', titel: 'Bei Pflegegrad 3 zahlen Sie ab ca. 923 € selbst', text: 'Beispielrechnung' },
            { href: '#dazu', titel: 'Dazu kommen 125 € je Fahrt, der doppelte Tagessatz an neun Feiertagen und Kost und Logis', text: 'Was dazukommt' },
            { href: '#vergleich', titel: 'Bei Pflegegrad 3 zahlt die Kasse für den Pflegedienst bis 1.497 € und für die Tagespflege bis 1.357 € im Monat, für die Kurzzeitpflege bis 3.539 € im Jahr', text: 'Vergleich' },
            { href: '#vergleich-heim', titel: 'Pflegeheim: im Schnitt 3.364 € Eigenanteil im ersten Jahr', text: 'Vergleich' },
            { href: '#checkliste', titel: 'Kosten-Checkliste mit allen Anträgen und Fristen zum Ausdrucken', text: 'Checkliste' },
          ]}
        />

        <RatgeberRumpf abschnitte={SECTIONS}>
          <Abschnitt
            id="preis"
            titel={
              <>
                <Anker id="kosten-uebersicht" />
                {zusammenhalten('Was 24-Stunden-Pflege bei Primundus im Monat kostet')}
              </>
            }
          >
            <Text>
              In der <a href="/24-stunden-pflege" className={QUELLE}>24-Stunden-Pflege</a> wohnt eine Betreuungskraft bei
              Ihrem Angehörigen. Primundus berechnet dafür ab 2.150 € im Monat. Der Preis stammt aus unserem
              Kostenrechner<P n={1} />. Was Pflegekasse und Finanzamt davon übernehmen, zeigt die Beispielrechnung unten.
              Was Pflegedienst, Tagespflege, Kurzzeitpflege und Heim kosten, steht im{' '}
              <a href="#vergleich" className={QUELLE}>Vergleich</a>.
            </Text>
            <Text>
              Der Name „24-Stunden-Pflege“ beschreibt, dass die Betreuungskraft mit im Haus wohnt und bei Bedarf auch nachts
              da ist. Der Vertrag mit Primundus begrenzt ihre Arbeitszeit, und außerhalb der Arbeitszeit kann sie das Haus
              verlassen<P n={2} />.
            </Text>
            <Text>
              Der Grundpreis gilt für eine Person, die allein oder mit Rollator geht und nachts keine Hilfe braucht. Er gilt,
              solange Sie keine besonderen Wünsche haben, etwa an einen Führerschein oder ausdrücklich an eine Frau. Enthalten
              ist die Deutsch-Stufe „grundlegend“. Der Rechner beschreibt sie so: Die Betreuungskraft „versteht und spricht
              nur wenige deutsche Wörter“. Die Aufschläge für andere Situationen stehen unter{' '}
              <a href="#faktoren" className={QUELLE}>Was den Preis verändert</a>.
            </Text>

            <Zwischentitel>
              <Anker id="polnische-pflegekraft" />
              Was im Monatspreis steckt
            </Zwischentitel>
            <Text>
              Im Monatspreis sind Lohn, Steuern und Sozialabgaben der Betreuungskraft enthalten, dazu die Organisation der
              Einsätze und Ihre Ansprechpartnerin. Marta Kapcio und ihr Team erreichen Sie täglich von 8 bis 20 Uhr. Unsere
              Betreuungskräfte kommen aus Polen, sind bei uns angestellt und in Polen sozialversichert (
              <a href="/rechtssicher" className={QUELLE}>Entsendung und A1-Bescheinigung</a>). Sie selbst werden nicht
              Arbeitgeber. Eine Vermittlungsgebühr oder Anzahlung gibt es nicht.
            </Text>
            <Text>
              Wird die Betreuungskraft krank, zahlen Sie für diese Tage nichts. Wir schicken schnellstmöglich Ersatz, in der
              Regel innerhalb von 3 Tagen.
            </Text>

            <Zwischentitel>
              <Anker id="beispielrechnung" />
              Beispielrechnung: Pflegegrad 3
            </Zwischentitel>
            <Text>
              Beispiel: Ihre Mutter hat Pflegegrad 3. Sie lebt allein, geht mit Rollator und schläft nachts durch. An die
              Betreuungskraft haben Sie keine besonderen Wünsche. Dann sieht die Rechnung so aus:
            </Text>
            <KostenWasserfall
              label="Beispielrechnung bei Pflegegrad 3: vom Monatspreis zum Betrag, den Sie selbst zahlen"
              kopf={['Posten', 'im Monat']}
              zeilen={[
                { art: 'preis', betrag: 2150, text: 'ab 2.150 €', posten: <>Betreuung<P n={1} /></> },
                { art: 'abzug', betrag: 599, text: '− 599 €', posten: <>Pflegegeld bei Pflegegrad 3<Q n={1} /></> },
                { art: 'abzug', betrag: 295, text: '− 295 €', posten: <>Entlastungsbudget: 3.539 € im Jahr, geteilt durch 12<Q n={[2, 3]} /></> },
                { art: 'abzug', betrag: 333, text: '− 333 €', posten: <>Steuerermäßigung: höchstens 4.000 € im Jahr, geteilt durch 12<Q n={10} /></> },
                { art: 'rest', betrag: 923, text: 'ab ca. 923 €', posten: 'Selbst zu tragen' },
              ]}
              fuss="Zuzüglich An- und Abreise, 125 € je Fahrt. Das Entlastungsbudget setzt voraus, dass Ihre Pflegekasse den Einsatz als Verhinderungspflege anerkennt."
            />
            <Text>
              Auf unserer Rechnung steht der volle Monatspreis. Pflegegeld und Entlastungsbudget zahlt die Pflegekasse an Ihre
              Mutter, die Steuerermäßigung bekommen Sie mit der Steuererklärung. Die Regeln zu jedem Posten stehen unter{' '}
              <a href="#wer-zahlt" className={QUELLE}>Wer was bezahlt</a>.
            </Text>

            <Zwischentitel>Taggenau abgerechnet, täglich kündbar</Zwischentitel>
            <Text>
              Der Tagessatz ist der Monatspreis geteilt durch 30, beim Grundpreis rund 72 €. Sie zahlen nur die Tage, an denen
              die Betreuungskraft bei Ihnen ist. Der Vertrag hat keine Mindestlaufzeit und ist täglich kündbar, ein Anruf
              genügt.
            </Text>
            <RechnerKasten src="apex-kosten" />
          </Abschnitt>

          <Abschnitt id="vergleich" titel="Pflegedienst, Tagespflege, Kurzzeitpflege, Heim: Kosten und Kassenanteil bei Pflegegrad 3">
            <Text>
              Für jede Form der Pflege zahlt die Pflegekasse einen festen Betrag oder bis zu einem Höchstbetrag. Den Rest
              zahlen Sie selbst. Die Karten zeigen die Beträge für Pflegegrad 3, die anderen Pflegegrade stehen in der
              Übersicht des Bundesgesundheitsministeriums<Q n={14} />.
            </Text>
            <Gruppen
              gruppen={[
                {
                  title: 'Ambulanter Pflegedienst',
                  punkte: [
                    <><Etikett>Die Kasse zahlt:</Etikett> bis 1.497 € im Monat als Pflegesachleistung<Q n={4} />. Nutzen Sie nur einen Teil davon, bekommen Sie anteilig Pflegegeld<Q n={22} />.</>,
                    <><Etikett>Sie zahlen:</Etikett> was über diesen Betrag hinausgeht. Jeder Pflegedienst vereinbart seine Preise mit den Pflegekassen, deshalb unterscheiden sie sich von Ort zu Ort<Q n={18} />.</>,
                    <><Etikett>Gut zu wissen:</Etikett> Ein Pflegedienst kommt zu festen Zeiten, etwa morgens zum Waschen. Spritzen und Verbände verordnet der Arzt, die zahlt die Krankenkasse<Q n={11} />.{' '}<a href="/24h-pflege-vs-ambulante-pflege" className={QUELLE}>Pflegedienst oder 24-Stunden-Pflege im Vergleich</a></>,
                  ],
                },
                {
                  title: 'Tagespflege',
                  punkte: [
                    <><Etikett>Die Kasse zahlt:</Etikett> ab Pflegegrad 2, bei Pflegegrad 3 bis 1.357 € im Monat für Pflege, Betreuung und die Fahrt. Das kommt zum Pflegegeld dazu und wird nicht angerechnet<Q n={[5, 14]} />.</>,
                    <><Etikett>Sie zahlen:</Etikett> Unterkunft, Verpflegung und Investitionskosten der Einrichtung<Q n={9} />. Dafür können Sie den Entlastungsbetrag von 131 € im Monat einsetzen<Q n={7} />.</>,
                    <><Etikett>Gut zu wissen:</Etikett> Ihr Angehöriger verbringt den Tag in der Einrichtung und ist abends und nachts zu Hause.{' '}<a href="/tagespflege-vs-24h-betreuung" className={QUELLE}>Tagespflege oder 24-Stunden-Pflege: Kosten</a></>,
                  ],
                },
                {
                  title: 'Kurzzeitpflege',
                  punkte: [
                    <><Etikett>Die Kasse zahlt:</Etikett> bis 3.539 € im Jahr für Pflege und Betreuung, höchstens acht Wochen lang<Q n={[3, 6]} />.</>,
                    <><Etikett>Sie zahlen:</Etikett> Unterkunft, Verpflegung und Investitionskosten, auch hier mit dem Entlastungsbetrag<Q n={[7, 9]} />.</>,
                    <><Etikett>Gut zu wissen:</Etikett> Kurzzeitpflege ist ein Heimplatz auf Zeit, etwa nach dem Krankenhaus. Die Kasse zahlt sie aus demselben Jahresbetrag wie die Verhinderungspflege. Was Sie dort verbrauchen, fehlt später für die Betreuung zu Hause.{' '}<a href="/kurzzeitpflege-oder-24h-pflege" className={QUELLE}>Kurzzeitpflege oder 24-Stunden-Pflege</a></>,
                  ],
                },
                {
                  title: <><Anker id="vergleich-heim" />Pflegeheim</>,
                  punkte: [
                    <><Etikett>Die Kasse zahlt:</Etikett> 1.319 € im Monat für die Pflege. Dazu kommt ein Zuschlag auf Ihren Anteil an den Pflegekosten, im ersten Jahr 15 %, ab dem vierten Jahr 75 %<Q n={14} />.</>,
                    <><Etikett>Sie zahlen:</Etikett> im Bundesschnitt 3.364 € im Monat im ersten Jahr, der Zuschlag ist schon abgezogen. Darin stecken 1.775 € für Pflege und Ausbildungskosten, 1.068 € für Unterkunft und Verpflegung und 521 € Investitionskosten<Q n={15} />. Mit jedem Jahr im Heim steigt der Zuschlag, und Ihr Anteil sinkt.</>,
                    <><Etikett>Gut zu wissen:</Etikett> Der Eigenanteil unterscheidet sich stark nach Bundesland.{' '}<a href="/pflegeheim-kosten-deutschland" className={QUELLE}>Pflegeheim-Kosten in Ihrem Bundesland</a></>,
                  ],
                },
                {
                  title: '24-Stunden-Pflege zu Hause',
                  punkte: [
                    <><Etikett>Pflegekasse und Steuer:</Etikett> 599 € Pflegegeld, anteilig 295 € Entlastungsbudget, wenn die Kasse den Einsatz als Verhinderungspflege anerkennt, und bis zu 333 € Steuerermäßigung im Monat.</>,
                    <><Etikett>Sie zahlen:</Etikett> bei Primundus ab ca. 923 € im Monat, dazu An- und Abreise und Kost und Logis.</>,
                    <><Etikett>Gut zu wissen:</Etikett> Die Betreuungskraft wohnt mit im Haus und ist bei Bedarf auch nachts da. Regelmäßige Einsätze in der Nacht kosten mehr.</>,
                  ],
                },
              ]}
            />
            <Text>
              Braucht Ihr Angehöriger ständig eine Pflegefachkraft, etwa wegen Beatmung, ist das außerklinische
              Intensivpflege. Eine dafür qualifizierte Ärztin oder ein Arzt verordnet sie, die Krankenkasse bezahlt
              sie<Q n={12} />. Erwachsene leisten für die ersten 28 Tage im Jahr eine Zuzahlung. Diese Pflege kann eine
              Betreuungskraft nicht übernehmen. <a href="/intensivpflege-zuhause" className={QUELLE}>Intensivpflege zu Hause</a>
            </Text>
            <HeimVsZuhause />
            <Text>
              Der Heimwert ist der Bundesdurchschnitt für das erste Jahr im Heim, unser Wert ein Ab-Preis. Der Heimwert ist
              außerdem vor Steuer gerechnet; auch im Heim kann ein Teil der Kosten die Steuer mindern<Q n={10} />. Im Heim
              sind Wohnen und Essen enthalten. Zu Hause zahlen Sie Miete und Lebensmittel weiter und stellen der
              Betreuungskraft Zimmer und Verpflegung.
            </Text>

            <Zwischentitel>Wann eine andere Lösung günstiger oder nötig ist</Zwischentitel>
            <Liste
              punkte={[
                'Braucht Ihr Angehöriger nur zu festen Zeiten Hilfe, morgens und abends, kann ein Pflegedienst genügen. Die Kasse zahlt dafür bei Pflegegrad 3 bis 1.497 € im Monat.',
                'Ist tagsüber niemand im Haus, abends aber die Familie, kann die Tagespflege reichen. Sie kommt zum Pflegegeld dazu.',
                'Ohne Pflegegrad gibt es kein Pflegegeld und kein Entlastungsbudget. Von den Zuschüssen bleibt dann nur die Steuerermäßigung.',
                'Steht kein eigenes Zimmer für die Betreuungskraft frei, ist 24-Stunden-Pflege nicht möglich.',
              ]}
            />
            <Kasten titel="Die Preisliste aller Pflegedienste in Ihrer Gegend bekommen Sie von der Pflegekasse">
              <Text>
                Fordern Sie bei der Pflegekasse die Leistungs- und Preisvergleichsliste an. Sie muss sie Ihnen schicken.
                Darin stehen die zugelassenen Pflegedienste und Einrichtungen in Ihrer Gegend mit ihren Preisen<Q n={8} />.
                Die Landesverbände der Pflegekassen stellen die Liste außerdem ins Internet.
              </Text>
            </Kasten>
          </Abschnitt>

          <Anker id="preisfaktoren" />
          <Abschnitt id="faktoren" titel="Was den Preis für Ihre Situation verändert">
            <Text>
              Der Kostenrechner fragt nach der Pflegesituation und nach Ihren Wünschen an die Betreuungskraft. Die Aufschläge
              auf den Grundpreis sind fest, gleiche Antworten ergeben den gleichen Preis<P n={1} />. Die Grafik zeigt, wie
              stark die Faktoren im Vergleich wiegen. Den Betrag für Ihre Situation nennt der Rechner.
            </Text>
            <Preisfaktoren stand={false} />
            <Text>
              Am meisten wiegen ein Ehepaar statt einer Person, Deutschkenntnisse der Stufe „gut“ und Hilfe mehrmals pro
              Nacht. Die Stufe „gut“ beschreibt der Rechner so: „Kann sich in nahezu allen Alltagssituationen auf Deutsch
              verständigen.“ Einen mittleren Aufschlag kosten Deutschkenntnisse der Stufe „kommunikativ“ und weitere Personen
              im Haushalt, für die die Betreuungskraft mitkocht und mitwäscht. Zur Stufe „kommunikativ“ heißt es im Rechner:
              „Kann sich auf einfache Weise auf Deutsch verständigen.“ Klein sind die Aufschläge für Hilfe einmal pro Nacht
              oder gelegentlich, für Rollstuhl oder Bettlägerigkeit, einen Führerschein, den Wunsch nach einer Betreuerin und
              Pflegegrad 5. Gleich bleibt der Preis bei Pflegegrad 1 bis 4, mit Rollator und unabhängig von der Erfahrung der
              Betreuungskraft.
            </Text>
            <Text>
              Beispiel 1: Ihr Vater hat Demenz und steht nachts mehrmals auf. Sie wünschen eine Betreuungskraft, die sich auf
              einfache Weise auf Deutsch mit ihm verständigen kann, also die Stufe „kommunikativ“. Zum Grundpreis kommen dann
              ein großer Aufschlag für die Nächte und ein mittlerer für die Sprache. Braucht Ihr Vater die ganze Nacht über
              Aufsicht, sprechen Sie vorher mit uns. Eine Betreuungskraft muss auch schlafen.
            </Text>
            <Text>
              <Anker id="zwei-personen" />
              Beispiel 2: Ihre Eltern leben zusammen, die Mutter hat Pflegegrad 3, der Vater Pflegegrad 2. Eine
              Betreuungskraft versorgt beide. Das kostet mehr als für eine Person, aber weit weniger als das Doppelte. Dafür
              bekommt jeder sein eigenes Pflegegeld und sein eigenes Entlastungsbudget. Mit der Steuerermäßigung, die es
              einmal je Haushalt gibt, sind das bis zu 1.869 € Zuschüsse im Monat.
            </Text>
          </Abschnitt>

          <Anker id="nebenkosten" />
          <Abschnitt id="dazu" titel="Was zum Monatspreis dazukommt: Fahrten, neun Feiertage, Zimmer">
            <Text>
              Diese Posten stehen im Vertrag. Sie können ihn lesen, bevor Sie sich entscheiden:{' '}
              <a href={MUSTERVERTRAG} className={QUELLE}>Mustervertrag als PDF</a>
              <P n={2} />.
            </Text>

            <Zwischentitel>An- und Abreise: 125 € je Fahrt</Zwischentitel>
            <Text>
              Die Betreuungskraft wird in der Regel direkt zu Ihnen nach Hause gebracht und wieder abgeholt. Jede Fahrt kostet
              125 €. Beim Wechsel alle 6 bis 8 Wochen fallen also 250 € an. Am Wechseltag berechnen wir den Tagessatz für
              beide Betreuungskräfte, weil An- und Abreisetag Arbeitstage sind. Wird eine Betreuungskraft krank, zahlen Sie
              für den Ersatz nur die Fahrten.
            </Text>

            <Zwischentitel>Feiertage: doppelter Tagessatz an neun Tagen</Zwischentitel>
            <Text>
              Laut Vertrag gilt an neun Feiertagen der doppelte Tagessatz: Karfreitag, Ostersonntag, Ostermontag, 1. Mai,
              Heiligabend, 1. und 2. Weihnachtstag, Silvester und Neujahr. Für alle anderen Feiertage berechnen wir den
              normalen Tagessatz.
            </Text>

            <Zwischentitel>Kost und Logis: Zimmer und Verpflegung</Zwischentitel>
            <Text>
              Die Betreuungskraft wohnt bei Ihrem Angehörigen. Sie stellen ihr ein eigenes Zimmer, möbliert, beheizt,
              abschließbar und mit Fenster, dazu Verpflegung. Küche und Bad nutzt sie mit.
            </Text>

            <Kasten titel="Keine Vermittlungsgebühr, keine Anzahlung, keine Mindestlaufzeit">
              <HakenListe
                punkte={[
                  'Keine Aufnahmegebühr',
                  'Krankheitstage der Betreuungskraft berechnen wir nicht',
                  'Keine Kündigungsfrist: täglich kündbar, ein Anruf genügt',
                  'Ihre Ansprechpartnerin kostet nichts extra',
                ]}
              />
              <MehrDazu label="Alles im Wortlaut:" links={[{ href: MUSTERVERTRAG, text: 'Mustervertrag als PDF' }, { href: '/leistungen', text: 'Was die Betreuungskraft übernimmt' }]} />
            </Kasten>
          </Abschnitt>

          <Abschnitt id="wer-zahlt" titel="Wer was bezahlt: Pflegekasse, Krankenkasse, Finanzamt, Sozialamt">
            <Text>
              Die Pflegekasse bezahlt die Betreuungskraft nicht direkt. Sie zahlt Leistungen an Ihren Angehörigen, und er
              setzt sie für die Betreuung ein. Bei welcher Kasse er versichert ist, spielt keine Rolle: Die Beträge stehen im
              Gesetz. Die private Pflegepflichtversicherung zahlt gleichwertige Leistungen<Q n={23} />.
            </Text>

            <Zwischentitel>Pflegegeld: 347 bis 990 € im Monat</Zwischentitel>
            <Text>
              Ab Pflegegrad 2 zahlt die Pflegekasse jeden Monat Pflegegeld: 347 € bei Pflegegrad 2, 599 € bei Pflegegrad 3,
              800 € bei Pflegegrad 4 und 990 € bei Pflegegrad 5<Q n={1} />. Ihr Angehöriger kann es frei verwenden, auch für
              die Betreuungskraft. Eine Bedingung gibt es: Einmal im Halbjahr ruft er eine Beratung zu Hause ab. Unterbleibt
              sie, kürzt die Kasse das Pflegegeld<Q n={1} />.
            </Text>

            <Zwischentitel>Entlastungsbudget: 3.539 € im Jahr</Zwischentitel>
            <Text>
              Für Verhinderungspflege und Kurzzeitpflege stellt die Kasse ab Pflegegrad 2 bis zu 3.539 € im Jahr
              bereit<Q n={3} />. Das Gesetz nennt das den Gemeinsamen Jahresbetrag, umgangssprachlich heißt er
              Entlastungsbudget. Sind Sie als Pflegeperson eingetragen und verhindert, etwa im Urlaub, zahlt die
              Verhinderungspflege die Betreuungskraft<Q n={2} />. Fragen Sie vorher bei der Pflegekasse, ob sie den Einsatz so
              anerkennt. Einen Antrag vorab brauchen Sie nicht. Die Rechnungen reichen Sie bis Ende des folgenden Jahres ein.
              Was am 31. Dezember nicht verbraucht ist, verfällt.{' '}
              <a href="/verhinderungspflege" className={QUELLE}>Verhinderungspflege und Entlastungsbudget</a>
            </Text>

            <Zwischentitel>Entlastungsbetrag und Pflegehilfsmittel</Zwischentitel>
            <Text>
              Daneben gibt es den Entlastungsbetrag von 131 € im Monat<Q n={7} />. Er ist zweckgebunden für Tages- oder
              Nachtpflege, Kurzzeitpflege, Pflegedienst oder anerkannte Alltagshilfen, in der Regel nicht für die
              Betreuungskraft. In unserer Beispielrechnung ziehen wir ihn deshalb nicht ab. Für Verbrauchsmittel wie
              Handschuhe und Desinfektionsmittel zahlt die Kasse bis 42 € im Monat<Q n={14} />.
            </Text>

            <Zwischentitel>Krankenkasse: Behandlungspflege</Zwischentitel>
            <Text>
              Die Krankenkasse zahlt die Betreuungskraft nicht. Sie zahlt die Behandlungspflege, die der Arzt verordnet, zum
              Beispiel Spritzen oder Verbände durch einen Pflegedienst<Q n={11} />. Das Pflegegeld bleibt dabei in voller
              Höhe. Beides lässt sich kombinieren: Die Betreuungskraft hilft im Alltag, der Pflegedienst übernimmt die
              Behandlungspflege.
            </Text>

            <Zwischentitel>Finanzamt: 20 %, höchstens 4.000 € im Jahr</Zwischentitel>
            <Text>
              20 % der Kosten ziehen Sie von Ihrer Einkommensteuer ab, höchstens 4.000 € im Jahr<Q n={10} />. Läuft die
              Betreuung das ganze Jahr, erreichen Sie den Höchstbetrag schon beim Grundpreis: 12 × 2.150 € sind 25.800 €, 20 %
              davon wären 5.160 €. Das gilt auch, wenn Sie die Erstattung der Pflegekasse für die Verhinderungspflege vorher
              abziehen; das Pflegegeld ziehen Sie nicht ab<Q n={24} />. Das Finanzamt verlangt eine Rechnung und eine Zahlung
              auf das Konto des Anbieters, Barzahlung zählt nicht. Die Ermäßigung hilft nur, wenn die Person, die die Rechnung
              bezahlt, Einkommensteuer zahlt. Das kann auch ein Kind sein, das die Betreuung der Mutter in deren Wohnung
              bezahlt<Q n={[10, 24]} />. Sie tragen die Kosten in der Anlage Haushaltsnahe Aufwendungen ein.{' '}
              <a href="/pflege-steuerlich-absetzen" className={QUELLE}>Pflege steuerlich absetzen</a>
            </Text>

            <Zwischentitel>Sozialamt: Hilfe zur Pflege</Zwischentitel>
            <Text>
              Reichen Rente und Vermögen nicht, kann das Sozialamt Hilfe zur Pflege leisten, auch für die Pflege zu Hause. Es
              entscheidet im Einzelfall und prüft Einkommen und Vermögen Ihres Angehörigen. Kinder zieht es nur heran, wenn
              ihr jährliches Gesamteinkommen über 100.000 € liegt<Q n={13} />.{' '}
              <a href="/24-stunden-pflege-kostenuebernahme" className={QUELLE}>Wer die Kosten der 24-Stunden-Pflege übernimmt</a>
            </Text>

            <Zwischentitel>
              <Anker id="pflegegrad-kosten" />
              Eigenanteil nach Pflegegrad
            </Zwischentitel>
            <KostenAufteilung stand={false} />
            <Text>
              Bei Pflegegrad 5 ist das Pflegegeld mit 990 € am höchsten. Die Betreuung kostet dort etwas mehr als der
              Grundpreis, Ihren Eigenanteil zeigt der Rechner. Bei Pflegegrad 1 gibt es kein Pflegegeld und kein
              Entlastungsbudget. Es bleiben der Entlastungsbetrag, die Pflegehilfsmittel und der Zuschuss für einen
              Umbau<Q n={14} />. Die Betreuung ist auch ohne Pflegegrad möglich. Beantragen Sie ihn trotzdem: Die Kasse zahlt
              ab dem Monat, in dem der Antrag eingeht<Q n={19} />.
            </Text>
          </Abschnitt>

          <Anker id="guenstiger" />
          <Abschnitt id="anbieter" titel="Preise vergleichen: andere Anbieter und CariFair">
            <Text>
              Die Einstiegspreise anderer Anbieter stehen mit Quelle und Stand in unserem{' '}
              <a href="/anbieter-vergleich" className={QUELLE}>Anbietervergleich</a>
              <P n={3} />. Rechnen Sie Tagespreise mal 30, bevor Sie vergleichen. Und fragen Sie bei jedem Ab-Preis, für
              welche Pflegesituation er gilt. Für uns gilt die Bestpreisgarantie: Bei uns zahlen Sie nie mehr als für ein
              vergleichbares Angebot. Legen Sie uns das Angebot vor, wir passen unseren Preis an. Marta antwortet innerhalb
              eines Werktags. <a href={GARANTIE} className={GARANTIE_LINK}>Was heißt vergleichbar?</a>
            </Text>
            <Text>
              DIE WELT hat Primundus sechs Jahre in Folge ausgezeichnet, mehr dazu auf der Seite{' '}
              <a href="/testsieger-24-stunden-pflege" className={QUELLE}>6× Testsieger</a>.
            </Text>

            <Zwischentitel>CariFair, das Modell des Caritasverbands für das Erzbistum Paderborn</Zwischentitel>
            <Text>
              Bei CariFair werden Sie selbst Arbeitgeber der Betreuungskraft und schließen den Arbeitsvertrag. Der
              Caritasverband für das Erzbistum Paderborn nennt dafür diese Kosten im Monat<Q n={16} />: 2.730 € Bruttogehalt
              nach Tarif, etwa 600 € Arbeitgeberanteil zur Sozialversicherung und 170 € für die Begleitung, im ersten Monat
              665 €. Dazu kommen Fahrtkosten gegen Beleg, die gesetzliche Unfallversicherung und auf Wunsch die
              Gehaltsabrechnung. Die Betreuungskraft arbeitet bei CariFair im Schnitt 38,5 Stunden in der Woche.
            </Text>

            <Zwischentitel>Selbstständige Betreuungskräfte: ein Hinweis</Zwischentitel>
            <Text>
              <strong className="font-semibold text-pm-ink">Hinweis:</strong> Es besteht die Gefahr der
              Scheinselbstständigkeit, wenn eine Betreuungskraft als Selbstständige auftritt, aber im Haushalt wohnt, nach
              Weisung der Familie arbeitet und nur diesen einen Auftraggeber hat, mit folgenden Konsequenzen für die Familie:
              Sie gilt dann als Arbeitgeberin und muss Sozialversicherungsbeiträge nachzahlen; hinzu kommen Bußgelder, bei
              Vorsatz ein Strafverfahren. Fragen Sie deshalb bei jedem Angebot, wer die Betreuungskraft anstellt.{' '}
              <a href="/scheinselbststaendigkeit-pflege-vermeiden" className={QUELLE}>Scheinselbstständigkeit vermeiden</a>
            </Text>
          </Abschnitt>

          <Stimmen eingebettet ids={STIMMEN_IDS} titel="Was Familien über unsere Kosten schreiben" />
          {/* Herkunft der Stimmen (P4); der Link steht unter dem Band, weil das Band selbst nur „Alle … Bewertungen lesen“ trägt */}
          <p className="-mt-8 text-[16px] leading-[1.6] text-pm-body">
            <a href="/erfahrungen#pruefung" className={QUELLE}>So prüfen wir Bewertungen</a>
            <P n={4} />
          </p>

          <Anker id="eigenanteil" />
          <Abschnitt id="checkliste" titel="Kosten-Checkliste: Anträge, Fristen und Belege zum Abhaken">
            <Text>
              Mit dieser Liste holen Sie die Zuschüsse, die Ihrem Angehörigen zustehen. Sie gilt bei jedem Anbieter.
            </Text>
            <a
              href={CHECKLISTE_PDF}
              download
              className="group flex items-center gap-4 self-start rounded-[16px] bg-white p-3 pr-5 shadow-lift transition-shadow hover:shadow-md"
            >
              <Image
                src="/downloads/kosten-checkliste-24-stunden-pflege-vorschau.png"
                alt="Kosten-Checkliste von Primundus: Anträge, Fristen und Belege zum Abhaken"
                width={72}
                height={102}
                className="h-[102px] w-[72px] flex-none rounded-[6px] border border-pm-line object-cover object-top"
              />
              <span className="text-[17px] font-semibold leading-[1.4] text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 group-hover:decoration-pm-taupe-ink">
                Kosten-Checkliste als PDF zum Ausdrucken
              </span>
            </a>
            <Gruppen
              haken
              gruppen={[
                {
                  title: 'Bei der Pflegekasse',
                  punkte: [
                    <>Pflegegrad beantragt. Die Kasse zahlt ab dem Monat des Antrags und muss in der Regel binnen 25 Arbeitstagen entscheiden<Q n={[19, 20]} />.</>,
                    <>Bescheid geprüft. Ist der Pflegegrad zu niedrig, legen Sie innerhalb eines Monats Widerspruch ein<Q n={21} />.</>,
                    <>Beratungsbesuch für dieses Halbjahr vereinbart, damit das Pflegegeld voll weiterläuft<Q n={1} />.</>,
                    <>Mit der Kasse geklärt, ob sie die Betreuung als Verhinderungspflege anerkennt. Rechnungen bis Ende des folgenden Jahres einreichen<Q n={2} />.</>,
                    <>Pflegehilfsmittel bis 42 € im Monat beantragt<Q n={14} />.</>,
                    <>Umbau geplant, etwa eine Dusche statt der Wanne? Bis 4.180 € je Maßnahme beantragen<Q n={14} />.</>,
                  ],
                },
                {
                  title: 'Beim Finanzamt',
                  punkte: [
                    <>Rechnungen aufbewahrt und per Überweisung bezahlt<Q n={10} />.</>,
                    'Geklärt, wer die Rechnung bezahlt und Einkommensteuer zahlt.',
                  ],
                },
                {
                  title: 'Im Bundesland',
                  punkte: [<>In Bayern: Landespflegegeld von 500 € im Jahr ab Pflegegrad 2 einmal beantragt<Q n={17} />.</>],
                },
                {
                  title: 'Im Angebot und zu Hause',
                  punkte: [
                    'Monatspreis, Kosten je Fahrt, Feiertage und Wechseltag stehen schriftlich im Angebot.',
                    'Ein eigenes Zimmer für die Betreuungskraft ist frei.',
                  ],
                },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="faq" titel="Häufige Fragen zu den Kosten der 24-Stunden-Pflege">
            <Fragen fragen={FRAGEN} />
            <MehrDazu label="Ihr Preis:" links={[{ href: RECHNER, text: 'Preis und passende Pflegekräfte in 2 Minuten' }]} />
          </Abschnitt>

          <Abschnitt id="quellen" titel="Quellen und Angaben von Primundus">
            <Quellenkasten
              einleitung={<strong className="font-bold text-pm-ink">Quellen, alle abgerufen am {AKTUALISIERT.sichtbar}</strong>}
              quellen={QUELLEN}
              angaben={ANGABEN}
              methode={
                <>
                  <h3 className="text-[18px] font-extrabold tracking-[-0.01em] text-pm-ink">So rechnen wir</h3>
                  <p>
                    Gesetzliche Beträge übernehmen wir aus dem Gesetzestext und der Übersicht des Bundesgesundheitsministeriums.
                    Jahresbeträge teilen wir durch 12 und runden auf ganze Euro. Unsere Preise stammen aus dem Kostenrechner,
                    Vertragsregeln aus dem Mustervertrag. Wo eine Angabe aus unseren eigenen Unterlagen stammt, steht im Text
                    ein hochgestelltes P mit Nummer; die Liste darüber nennt die Unterlage.
                  </p>
                </>
              }
            />
          </Abschnitt>

          <Abschnitt id="weitere-themen" titel="Alle Artikel zu Kosten und Finanzierung">
            <MehrDazu label="Zuschüsse und Leistungen:" links={[
              { href: '/pflegegeld', text: 'Pflegegeld 2026' },
              { href: '/entlastungsbetrag', text: 'Entlastungsbetrag' },
              { href: '/verhinderungspflege', text: 'Verhinderungspflege und Entlastungsbudget' },
              { href: '/pflegesachleistungen', text: 'Pflegesachleistungen' },
            ]} />
            <MehrDazu label="Eigenanteil senken:" links={[
              { href: '/eigenanteil-24h-pflege-senken', text: 'Alle Möglichkeiten' },
              { href: '/pflege-steuerlich-absetzen', text: 'Pflege steuerlich absetzen' },
              { href: '/kombinationsleistung-pflege', text: 'Kombinationsleistung nutzen' },
              { href: '/sozialhilfe-bei-pflegebedarf', text: 'Sozialhilfe bei Pflegebedarf' },
            ]} />
            <MehrDazu label="Finanzierung:" links={[
              { href: '/finanzierung', text: 'Finanzierung der 24h-Pflege' },
              { href: '/pflegeversicherung-leistungen-uebersicht', text: 'Pflegeversicherung: alle Leistungen' },
              { href: '/foerderungen-nach-bundesland', text: 'Förderungen nach Bundesland' },
              { href: '/kurzzeitpflege', text: 'Kurzzeitpflege nutzen' },
            ]} />
            {/* 28.11.2026: Diese vier Ziele standen in den gestrichenen Abschnitten „Kosten nach Pflegegrad“ und „Eigenanteil
                senken“ (Neufassung). Interne Links fallen nie weg (Memory interne-linklisten-nicht-kuerzen), Ankertexte wie bisher. */}
            <MehrDazu label="Pflegegrad und Umbau:" links={[
              { href: '/pflegegrade', text: 'Alle Pflegegrade 2026' },
              { href: '/pflegegrad-beantragen', text: 'Pflegegrad beantragen' },
              { href: '/pflegegrad-erhoehen', text: 'Pflegegrad erhöhen' },
              { href: '/wohnraumanpassung-foerderung', text: 'Wohnraumanpassung: Förderung' },
            ]} />
            <MehrDazu label="Vergleiche:" links={[
              { href: '/pflegeheim-kosten-deutschland', text: 'Pflegeheim-Kosten Deutschland' },
              { href: '/pflegeheim-kosten-deutschland', text: 'Pflegeheim-Kosten je Bundesland' },
              { href: '/24h-pflege-vs-pflegeheim-kosten', text: '24h-Pflege gegen Pflegeheim: Kosten' },
            ]} />
          </Abschnitt>
        </RatgeberRumpf>
      </div>

      <KontaktBand ohneBewertungen />
    </>
  )
}
