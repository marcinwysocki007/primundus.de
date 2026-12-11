import type { Metadata } from 'next'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { KNOPF, KontaktBand } from '@/components/ArticleCTA'
import {
  Abschnitt, Fragen, Kasten, MehrDazu, RatgeberKopf, RatgeberRumpf, Schritte, StandardUnterzeile, Tabelle, Text, Werte, Zwischentitel, zusammenhalten,
} from '@/components/vorlage/Ratgeber'
import { P, Q, Quellenkasten, type QuelleEintrag } from '@/components/vorlage/Quellen'
import { KostentraegerReihenfolge } from '@/components/grafik/KostentraegerReihenfolge'
import { GARANTIE, Stimmen } from '@/components/vertrauen/Vertrauen'
import { Weiterlesen } from '@/components/Weiterlesen'
import { ArticleProgressBar } from '@/components/ArticleProgressBar'
import { ArticleTOC } from '@/components/ArticleTOC'
import { aktualisiertAm } from '@/lib/lastmod'
import { PERSON_MARTA_ID } from '@/lib/schema'

// Neufassung 28.11.2026 nach dem Google-Update vom November. Vorlage, sichtbarer Wortlaut 1:1:
// seo-reports/entwuerfe/24-stunden-pflege-kostenuebernahme-2026-11-28.md (Fassung 5, Prüfrunde 4 PASS).
// Gliederung nach den Suchanteilen der Seite (Preis 36 %, Sozialamt 29 %, Pflegekasse 17 %, „wer zahlt“ 11 %,
// Krankenkasse 5 %): Antwort, Übersicht mit der einen Beispielrechnung, Sozialamt als längster Abschnitt mit den Kindern
// als Unterabschnitt, Pflegekasse, Finanzamt kurz, was keine Stelle zahlt, Anträge mit Fristen und Checkliste.
// Sichtbar verantwortlich ist Marta Kapcio (Autorzeile und Kasten am Ende, kein Prüfvermerk). Paragrafen in der Tabelle
// sind verlinkt, im Text steht je Beleg ein Verweis [n] auf den Quellenkasten, eigene Angaben als P1 bis P3.
//
// Vorher (27.10.2026): 1.172 Wörter, keine Quellenlinks, drei verschiedene Rechnungen (894 € in Vorspann und FAQ, 923 €
// im Kasten), „springt das Sozialamt ein“, Haus „geschützt, solange der Ehepartner darin wohnt“.

const AKTUALISIERT = aktualisiertAm('24-stunden-pflege-kostenuebernahme', '11. Dezember 2026')
const RECHNER = 'https://kostenrechner.primundus.de/?start=1&src=apex-kostenuebernahme'
const MUSTERVERTRAG = 'https://kundenportal.primundus.de/primundus-mustervertrag.pdf'
const H1 = 'Kostenübernahme bei der 24-Stunden-Pflege: Was Pflegekasse, Finanzamt und Sozialamt zahlen'

const SECTIONS = [
  { id: 'wer-zahlt-was', title: 'Feste Regeln bei Pflegekasse und Steuer, Einzelfall beim Sozialamt' },
  { id: 'wenn-das-geld-nicht', title: 'Wenn das Geld nicht reicht: Hilfe zur Pflege vom Sozialamt' },
  { id: 'pflegekasse', title: 'Die Pflegekasse zahlt Pflegegeld und das Entlastungsbudget' },
  { id: 'finanzamt', title: 'Das Finanzamt zieht 20 % der Kosten von der Steuer ab' },
  { id: 'was-nicht-gezahlt', title: 'Was die Kassen für die Betreuungskraft nicht zahlen' },
  { id: 'antraege', title: 'Was Sie wann beantragen' },
  { id: 'haeufige-fragen-zur-kostenuebernahme', title: 'Häufige Fragen zur Kostenübernahme' },
  { id: 'quellen', title: 'Quellen' },
]

// Beschreibung: Hauptfassung des Entwurfs misst laut check-snippets 933 px (Grenze 920). Minimal gekürzt mit der
// Wendung aus der Alternative des Entwurfs („Sozialamt: Einzelfall“ statt „Sozialamt zahlt im Einzelfall“), 885 px.
// openGraph-Titel ohne „ | Primundus“ wie /kosten und /24-stunden-pflege; mit dem Zusatz wären es 673 px (Grenze 580).
export const metadata: Metadata = {
  title: 'Kostenübernahme 24-Stunden-Pflege: Pflegekasse, Sozialamt',
  description:
    'Pflegekasse: feste Beträge. Steuer sinkt um 20 % der Kosten, bis 4.000 €/Jahr. Sozialamt: Einzelfall; Kinder erst über 100.000 € Jahreseinkommen.',
  alternates: { canonical: 'https://primundus.de/24-stunden-pflege-kostenuebernahme' },
  openGraph: {
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
    title: 'Kostenübernahme 24-Stunden-Pflege: Pflegekasse, Sozialamt',
    description: 'Pflegekasse: feste Beträge. Steuer sinkt um 20 % der Kosten, bis 4.000 €/Jahr. Sozialamt: Einzelfall; Kinder erst über 100.000 € Jahreseinkommen.',
    url: 'https://primundus.de/24-stunden-pflege-kostenuebernahme',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'article',
  },
}

// Sichtbare Fragen = Daten für Google (eine Quelle), Antworten ohne Links, damit Text und Schema zeichengleich bleiben
const FRAGEN = [
  {
    q: 'Zahlt das Sozialamt die 24-Stunden-Pflege zu Hause?',
    a: 'Es kann sie mitfinanzieren und entscheidet im Einzelfall. Vorher zählen das Pflegegeld, das Ersparte über 10.000 € je Person und ein angemessener Teil des Einkommens über einer Einkommensgrenze. Auf ein Heim darf das Amt nur verweisen, wenn der Umzug zumutbar ist und die Pflege zu Hause unverhältnismäßig mehr kostet. Geld gibt es ab dem Tag, an dem das Amt von Ihrem Bedarf erfährt. Schreiben Sie ihm deshalb vor dem Start der Betreuung.',
  },
  {
    q: 'Übernimmt die Pflegekasse die Kosten der 24-Stunden-Pflege?',
    a: 'Zum Teil. Ab Pflegegrad 2 zahlt sie Pflegegeld von 347 bis 990 € im Monat, das die Familie für die Betreuung einsetzen kann. Erkennt sie den Einsatz als Verhinderungspflege an, erstattet sie außerdem bis zu 3.539 € im Jahr aus dem Entlastungsbudget. Weitere Rechnungen der Betreuungskraft übernimmt sie nicht, und den Entlastungsbetrag von 131 € gibt es in der Regel nicht für die Betreuungskraft.',
  },
  {
    q: 'Zahlt die Krankenkasse eine 24-Stunden-Pflege?',
    a: 'Nein, die Krankenkasse zahlt keine Betreuungskraft. Sie zahlt Behandlungspflege auf ärztliche Verordnung, die ein Pflegedienst erbringt, etwa Wundversorgung oder Insulinspritzen. Für die Betreuung zu Hause ist die Pflegekasse zuständig. Sie gehört zur Krankenkasse der pflegebedürftigen Person: Dort beantragen Sie den Pflegegrad, und von dort kommt das Pflegegeld.',
  },
  {
    q: 'Müssen Kinder für die Pflege ihrer Eltern zahlen?',
    a: 'Dem Sozialamt gegenüber nur, wenn ihr jährliches Gesamteinkommen über 100.000 € liegt, gerechnet für jedes Kind einzeln (§ 94 Abs. 1a SGB XII). Unter dieser Grenze holt sich das Amt kein Geld von den Kindern zurück, auch nicht aus ihrem Vermögen. Das Amt geht zunächst davon aus, dass die Kinder darunter liegen. Enkel zieht es nicht heran. Einkommen und Vermögen des Ehepartners der pflegebedürftigen Person prüft es dagegen mit.',
  },
  {
    q: 'Wie viel Geld darf man haben, bevor das Sozialamt hilft?',
    a: '10.000 € Erspartes je Person, bei Ehepaaren 20.000 €; was darüber liegt, fließt zuerst in die Pflege. Das Gesetz schützt auch ein angemessenes Haus, in dem die pflegebedürftige Person allein oder mit Angehörigen wohnt, wenn nach ihrem Tod Angehörige darin wohnen sollen. Nach dem Wortlaut gilt das auch, wenn erst später ein Kind einziehen soll; wie das Amt den Fall sieht, prüft es einzeln. Für das Einkommen gilt bei Pflege zu Hause eine eigene Grenze; von dem Teil darüber fließt ein angemessener Anteil in die Pflege.',
  },
  {
    q: 'Kann man die 24-Stunden-Pflege von der Steuer absetzen?',
    a: 'Ja, mit 20 % der Kosten, höchstens 4.000 € im Jahr (§ 35a EStG). Bei einem Monatspreis von 2.150 € erreichen Sie diese Grenze. Das Finanzamt verlangt eine Rechnung und eine Überweisung; Barzahlung zählt nicht. Die Ermäßigung mindert die Einkommensteuer und wirkt deshalb nur, soweit welche anfällt. Sie tragen die Beträge in die Anlage „Haushaltsnahe Aufwendungen“ ein.',
  },
]

const GESETZ = 'https://www.gesetze-im-internet.de/'

// Quellenkasten: Nummer = Position in der Liste (quelle-1 …), im Text als <Q n={…} />. Reihenfolge und Namen wie im
// Entwurf (Gesetze nach Gesetzbuch, dann Behörden und Beratungsstellen). Alle am Tag von AKTUALISIERT abgerufen; bei
// jeder späteren Textänderung alle Links neu öffnen, sonst stimmt „siehe Datum oben“ nicht mehr.
const QUELLEN: QuelleEintrag[] = [
  { titel: '§ 7b SGB XI, Pflegeberatung', href: `${GESETZ}sgb_11/__7b.html` },
  { titel: '§ 18c SGB XI, Bescheid und Frist', href: `${GESETZ}sgb_11/__18c.html` },
  { titel: '§ 33 SGB XI, Leistungsbeginn', href: `${GESETZ}sgb_11/__33.html` },
  { titel: '§ 36 SGB XI, Pflegesachleistung', href: `${GESETZ}sgb_11/__36.html` },
  { titel: '§ 37 SGB XI, Pflegegeld und Beratungsbesuch', href: `${GESETZ}sgb_11/__37.html` },
  { titel: '§ 38 SGB XI, Kombinationsleistung', href: `${GESETZ}sgb_11/__38.html` },
  { titel: '§ 39 SGB XI, Verhinderungspflege', href: `${GESETZ}sgb_11/__39.html` },
  { titel: '§ 40 SGB XI, Pflegehilfsmittel und Wohnumfeld', href: `${GESETZ}sgb_11/__40.html` },
  { titel: '§ 42a SGB XI, Gemeinsamer Jahresbetrag', href: `${GESETZ}sgb_11/__42a.html` },
  { titel: '§ 45b SGB XI, Entlastungsbetrag', href: `${GESETZ}sgb_11/__45b.html` },
  { titel: '§ 46 SGB XI, Pflegekassen', href: `${GESETZ}sgb_11/__46.html` },
  { titel: '§ 37 SGB V, häusliche Krankenpflege', href: `${GESETZ}sgb_5/__37.html` },
  { titel: '§ 13 SGB XII, Vorrang ambulanter Leistungen', href: `${GESETZ}sgb_12/__13.html` },
  { titel: '§ 18 SGB XII, Einsetzen der Sozialhilfe', href: `${GESETZ}sgb_12/__18.html` },
  { titel: '§ 61 SGB XII, Hilfe zur Pflege', href: `${GESETZ}sgb_12/__61.html` },
  { titel: '§ 63 SGB XII, Leistungen', href: `${GESETZ}sgb_12/__63.html` },
  { titel: '§ 63b SGB XII, Nachrang', href: `${GESETZ}sgb_12/__63b.html` },
  { titel: '§ 85 SGB XII, Einkommensgrenze', href: `${GESETZ}sgb_12/__85.html` },
  { titel: '§ 87 SGB XII, Einsatz über der Grenze', href: `${GESETZ}sgb_12/__87.html` },
  { titel: '§ 90 SGB XII, Vermögen', href: `${GESETZ}sgb_12/__90.html` },
  { titel: '§ 93 SGB XII, Übergang von Ansprüchen', href: `${GESETZ}sgb_12/__93.html` },
  { titel: '§ 94 SGB XII, Unterhalt, 100.000-€-Grenze', href: `${GESETZ}sgb_12/__94.html` },
  { titel: '§ 102 SGB XII, Kostenersatz durch Erben', href: `${GESETZ}sgb_12/__102.html` },
  { titel: 'Verordnung zu § 90 Abs. 2 Nr. 9 SGB XII (10.000 €)', href: `${GESETZ}bshg_88abs2dv_1988/__1.html` },
  { titel: '§ 16 SGB IV, Gesamteinkommen', href: `${GESETZ}sgb_4/__16.html` },
  { titel: '§ 35a EStG', href: `${GESETZ}estg/__35a.html` },
  { titel: '§ 84 SGG, Widerspruchsfrist', href: `${GESETZ}sgg/__84.html` },
  {
    // Drei Paragrafen, drei Adressen: der Eintrag trägt die Links selbst
    titel: (
      <>
        §§ <Extern href={`${GESETZ}bgb/__528.html`}>528</Extern>, <Extern href={`${GESETZ}bgb/__529.html`}>529</Extern>,{' '}
        <Extern href={`${GESETZ}bgb/__534.html`}>534</Extern> BGB, Rückforderung von Schenkungen
      </>
    ),
  },
  { titel: 'Bundesgesundheitsministerium: Antragsverfahren für Pflegeleistungen', href: 'https://www.bundesgesundheitsministerium.de/pflegegrade' },
  {
    titel: 'Bayernportal: Sozialhilfe, Beantragung von Hilfe zur Pflege (Unterlagen, Zuständigkeit der Bezirke)',
    href: 'https://www.bayernportal.de/dokumente/leistung/272090423446',
  },
  { titel: 'Landesamt für Pflege Bayern: Landespflegegeld', href: 'https://www.lfp.bayern.de/landespflegegeld/' },
  {
    titel: 'Verbraucherzentrale: Sozialhilfe, wann sich das Sozialamt an Pflegekosten beteiligt',
    href: 'https://www.verbraucherzentrale.de/wissen/gesundheit-pflege/pflege-im-heim/sozialhilfe-wann-sich-das-sozialamt-an-pflegekosten-beteiligt-55159',
  },
  { titel: 'betanet (beta Institut): Häusliche Pflege, Sozialhilfe', href: 'https://www.betanet.de/haeusliche-pflege-sozialhilfe.html' },
]

// Eigenangabe Primundus (Entwurf, Quellen), im Text als <P n={…} />
const ANGABEN: QuelleEintrag[] = [
  { titel: 'Monatspreis ab 2.150 € (Kostenrechner)', href: RECHNER },
  { titel: 'An- und Abreise 125 € je Strecke (Mustervertrag)', href: MUSTERVERTRAG },
  { titel: 'Profile der Betreuungskräfte mit Foto, Erfahrung und Deutschniveau (Kundenportal)' },
]

// Drei Rückmeldungen direkt an Primundus zu Kosten und Rechnung (lib/bewertungen-direkt.ts), keine aus den 9 Standardzitaten
const STIMMEN_IDS = ['k-20251123-margret', 'k-20251029-rainer', 'k-20260327-marco']

// Checkliste „Diese Unterlagen brauchen Sie“, Wortlaut wie im Entwurf
const CHECKLISTE: { titel: string; punkte: string[] }[] = [
  {
    titel: 'Für die Pflegekasse',
    punkte: [
      'Versichertenkarte Ihrer Mutter oder Ihres Vaters',
      'Arztberichte und, falls vorhanden, Entlassbrief aus dem Krankenhaus',
      'aktueller Medikamentenplan',
      'Notizen aus einer Woche: wobei Ihre Mutter Hilfe braucht, auch nachts',
      'nach der Begutachtung: Bescheid und Gutachten',
    ],
  },
  {
    titel: 'Für Verhinderungspflege und Steuer',
    punkte: [
      'Rechnungen der Betreuung',
      'Kontoauszüge mit den Überweisungen',
      'die Tage, an denen Sie als Pflegeperson verhindert waren',
    ],
  },
  {
    titel: 'Für das Sozialamt',
    punkte: [
      'Personalausweis',
      'Bescheid der Pflegekasse und Gutachten des Medizinischen Dienstes',
      'ärztliche Unterlagen',
      'Nachweise über Kranken- und Pflegeversicherung',
      'Rentenbescheid und Einkommensnachweise, auch des Ehepartners',
      'Kontoauszüge und Nachweise über Sparguthaben, Depots, Lebensversicherungen und Immobilien',
      'Mietvertrag oder Nachweis der Wohnkosten',
      'schriftliches Angebot mit dem Monatspreis der Betreuung',
    ],
  },
]

const schemaMarkup = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: H1,
    author: { '@id': PERSON_MARTA_ID },
    publisher: { '@type': 'Organization', name: 'Primundus', logo: 'https://primundus.de/images/primundus_logo_header.webp' },
    datePublished: '2026-08-14',
    dateModified: AKTUALISIERT.iso,
    mainEntityOfPage: 'https://primundus.de/24-stunden-pflege-kostenuebernahme',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // Wie die sichtbare Brotkrumenzeile (vorher im Schema „Finanzierung“, sichtbar „Kosten“)
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://primundus.de/' },
      { '@type': 'ListItem', position: 2, name: 'Kosten', item: 'https://primundus.de/kosten' },
      { '@type': 'ListItem', position: 3, name: 'Kostenübernahme', item: 'https://primundus.de/24-stunden-pflege-kostenuebernahme' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAGEN.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

const QUELLE = 'text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors'

function Extern({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={QUELLE}>
      {children}
    </a>
  )
}

/** Paragraf in der Tabelle als Link auf gesetze-im-internet.de (neuer Tab) */
function Gesetz({ pfad, children }: { pfad: string; children: ReactNode }) {
  return <Extern href={`${GESETZ}${pfad}.html`}>{children}</Extern>
}

function Hinweis() {
  return <strong className="font-semibold text-pm-ink">Hinweis:</strong>
}

// Alte Abschnitts-ids der Fassung vom 27.10.2026, die es nicht mehr gibt: als unsichtbare Sprungmarke am passenden neuen
// Abschnitt, damit Links von außen (Lesezeichen, KI-Antworten) weiter an die richtige Stelle springen.
function Anker({ id }: { id: string }) {
  return <span id={id} aria-hidden className="block scroll-mt-[88px] md:scroll-mt-[150px]" />
}

// Antwort unter dem Knopf (Martin 23.09.: Knopf mit Gesichtern und Sternen direkt unter der H1 und einer Unterzeile).
// Der zweite Absatz ist die eilige Handlung, direkt unter der Antwort (Prüfrunde 1, Befund 3).
const ANTWORT = (
  <>
    Die Pflegekasse zahlt ab Pflegegrad 2 Pflegegeld von 347 bis 990 € im Monat. Dazu kommen bis zu 3.539 € im Jahr aus dem
    Entlastungsbudget, wenn die Kasse den Einsatz als Verhinderungspflege anerkennt, also als Ersatz für verhinderte
    Angehörige. Das Finanzamt zieht 20 % der Kosten von der Einkommensteuer ab, höchstens 4.000 € im Jahr. Reicht das mit
    Rente und Ersparnissen nicht, kann das Sozialamt im Einzelfall mitzahlen; Kinder zieht es erst heran, wenn ihr
    jährliches Gesamteinkommen über 100.000 € liegt.
    <span className="mt-4 block">
      Wird das Geld knapp, schreiben Sie dem Sozialamt, bevor die Betreuung beginnt. Für die Zeit, bevor es von Ihrem Bedarf
      wusste, zahlt es nicht.
    </span>
  </>
)

// Checkliste zum Abhaken: Aufbau wie `Gruppen`, aber leere Kästchen statt Häkchen (wie /24-stunden-pflege)
function Ankreuzliste() {
  return (
    <div className="border-t border-pm-line">
      {CHECKLISTE.map((g) => (
        <div key={g.titel} className="py-5 border-b border-pm-line md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
          <h4 className="text-[18px] font-bold leading-[1.35] tracking-[-0.015em] text-pm-ink">{g.titel}</h4>
          <ul className="mt-2 md:mt-0 grid gap-2.5">
            {g.punkte.map((p) => (
              <li key={p} className="flex gap-3 text-[17px] leading-[1.6] text-pm-body">
                <span aria-hidden="true" className="mt-[4px] h-[19px] w-[19px] flex-none rounded-[5px] border-2 border-pm-taupe bg-white" />
                <span className="min-w-0">{p}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function KostenuebernahmePage() {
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
            { label: 'Kosten', href: '/kosten' },
            { label: 'Kostenübernahme' },
          ]}
          augenbraue="Ratgeber Kosten"
          titel={H1}
          knopf={{ href: RECHNER, text: 'Preis & Pflegekräfte ansehen' }}
          knopfOben
          unterzeile={<StandardUnterzeile />}
          einleitungTitel="Wer übernimmt die Kosten der 24-Stunden-Pflege?"
          einleitung={ANTWORT}
          aktualisiert={AKTUALISIERT.sichtbar}
          lesezeit="9 Min."
          autor={{ geaendert: 'Text neu gegliedert, alle Leistungen mit Paragraf und Link, Antragsweg, Fristen und Checkliste ergänzt' }}
        />

        <RatgeberRumpf abschnitte={SECTIONS}>
          <Abschnitt
            id="wer-zahlt-was"
            titel={
              <>
                <Anker id="die-drei-toepfe-pflegekasse" />
                {zusammenhalten('Feste Regeln bei Pflegekasse und Steuer, Einzelfall beim Sozialamt')}
              </>
            }
          >
            <Text>
              Die Pflegekasse bezahlt die Betreuungskraft nicht direkt. Sie überweist Ihrer Mutter oder Ihrem Vater jeden Monat
              Pflegegeld, und davon kann die Familie einen Teil der Betreuung bezahlen. Das Finanzamt gleicht einen weiteren
              Teil über die Steuererklärung aus. Das Sozialamt zahlt erst, wenn es von Ihrem Bedarf weiß, und nach einer
              Prüfung.
            </Text>
            <Tabelle
              kopf={['Wer zahlt', 'Leistung und Gesetz', 'Betrag und Bedingung']}
              zeilen={[
                [
                  'Pflegekasse',
                  <>Pflegegeld, <Gesetz pfad="sgb_11/__37">§ 37 SGB XI</Gesetz></>,
                  '347 € (Pflegegrad 2), 599 € (3), 800 € (4), 990 € (5) im Monat; Beratungsbesuch einmal im Halbjahr Pflicht',
                ],
                [
                  'Pflegekasse',
                  <>Entlastungsbudget für Verhinderungspflege, <Gesetz pfad="sgb_11/__39">§ 39</Gesetz> und <Gesetz pfad="sgb_11/__42a">§ 42a SGB XI</Gesetz></>,
                  'bis 3.539 € im Jahr gegen Rechnung; Bedingung im Beispiel unten',
                ],
                [
                  'Pflegekasse',
                  <>Entlastungsbetrag, <Gesetz pfad="sgb_11/__45b">§ 45b SGB XI</Gesetz></>,
                  '131 € im Monat, zweckgebunden für Tages- oder Nachtpflege, Kurzzeitpflege, Pflegedienst oder anerkannte Alltagshilfen, in der Regel nicht für die Betreuungskraft',
                ],
                [
                  'Finanzamt',
                  <>Steuerermäßigung, <Gesetz pfad="estg/__35a">§ 35a EStG</Gesetz></>,
                  '20 % der Kosten, höchstens 4.000 € im Jahr; nur mit Rechnung und Überweisung',
                ],
                [
                  'Sozialamt',
                  <>Hilfe zur Pflege, <Gesetz pfad="sgb_12/__61">§§ 61 ff. SGB XII</Gesetz></>,
                  'Einzelfall nach Prüfung von Einkommen und Vermögen; 10.000 € Erspartes je Person bleiben geschützt',
                ],
                [
                  'Krankenkasse',
                  <>Behandlungspflege, <Gesetz pfad="sgb_5/__37">§ 37 SGB V</Gesetz></>,
                  'Spritzen, Verbände, Medikamente durch einen Pflegedienst auf ärztliche Verordnung; nicht die Betreuungskraft',
                ],
              ]}
              fuss="Die Paragrafen führen zum Gesetzestext auf gesetze-im-internet.de. Die Beträge gelten unabhängig davon, wer die Betreuung organisiert."
            />

            <Kasten>
              <h3 className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink [text-wrap:balance]">
                <Anker id="was-bleibt-am-ende" />
                Beispiel: Pflegegrad 3, eine Betreuungskraft wohnt mit im Haus
              </h3>
              <Werte
                zeilen={[
                  ['ab 2.150 €', <>Monatspreis bei Primundus<P n={1} /></>],
                  ['− 599 €', <>Pflegegeld bei Pflegegrad 3<Q n={5} /></>],
                  ['− 295 €', <>Entlastungsbudget, anteilig aus 3.539 € im Jahr<Q n={[7, 9]} /></>],
                  ['− 333 €', <>Steuerermäßigung, anteilig aus 4.000 € im Jahr<Q n={26} /></>],
                  ['ab ca. 923 €', <strong key="rest" className="font-bold text-pm-ink">Bleibt im Monat</strong>],
                ]}
              />
              <Text>
                Das Entlastungsbudget setzt voraus, dass Ihre Kasse den Einsatz als Verhinderungspflege anerkennt. Die Zuschüsse
                senken Ihren Eigenanteil; im Monatspreis sind sie nicht eingerechnet. Dazu kommen An- und Abreise der
                Betreuungskraft mit 125 € je Strecke<P n={2} />, und an neun Feiertagen, die im Vertrag stehen, gilt der doppelte
                Tagessatz. Kost und Logis stellen Sie. Eine Vermittlungsgebühr oder Anzahlung gibt es nicht. Die Betreuungskraft
                ist bei Bedarf auch nachts vor Ort; regelmäßige Einsätze in der Nacht müssen ausgeglichen werden und erhöhen den
                Preis. Alle Preisbestandteile erklärt die Seite{' '}
                <a href="/kosten" className={QUELLE}>Kosten der 24-Stunden-Pflege</a>.
              </Text>
              <a href={RECHNER} referrerPolicy="no-referrer-when-downgrade" className={`${KNOPF} sm:self-start`}>
                Preis und Zuschüsse in 2 Minuten sehen
              </a>
              <p className="text-[15px] leading-[1.5] text-pm-body">
                <a href={GARANTIE} className={`font-semibold ${QUELLE}`}>Bestpreisgarantie</a>: Bei uns zahlen Sie nie mehr als für
                ein vergleichbares Angebot.
              </p>
            </Kasten>
          </Abschnitt>

          <Abschnitt id="wenn-das-geld-nicht" titel="Wenn das Geld nicht reicht: Hilfe zur Pflege vom Sozialamt">
            <KostentraegerReihenfolge />
            <Text>
              Reichen Rente, Pflegegeld und Erspartes nicht, können Sie beim Sozialamt Hilfe zur Pflege beantragen (§§ 61 ff.
              SGB XII)<Q n={15} />. Das Sozialamt kommt zuletzt: Was die Pflegekasse für denselben Zweck zahlt, zieht es von
              seiner Hilfe ab<Q n={17} />. Für die Pflege zu Hause gibt es diese Hilfe ab Pflegegrad 2. Bei Pflegegrad 1 zahlt
              das Amt nur einzelne Leistungen wie Pflegehilfsmittel und den Entlastungsbetrag<Q n={16} />.
            </Text>
            <Text>
              Eine Betreuungskraft im Haushalt kann das Sozialamt mitfinanzieren<Q n={33} />. Ob und in welcher Höhe,
              entscheidet es im Einzelfall. Verbindlich ist erst der Bescheid des Amts. Vorher kann niemand eine Zahlung
              zusagen, auch wir nicht.
            </Text>

            <Zwischentitel>Das Sozialamt prüft Einkommen und Vermögen</Zwischentitel>
            <Text>
              Beim Einkommen rechnet das Amt die Rente Ihrer Mutter und das Einkommen ihres Ehepartners gegen eine
              Einkommensgrenze. Die Grenze besteht aus dem Doppelten des Regelsatzes, den angemessenen Wohnkosten und einem
              Zuschlag für den Ehepartner. Der Regelsatz ist der Betrag, den die Sozialhilfe für den Lebensunterhalt eines
              Erwachsenen ansetzt. Von dem Einkommen über der Grenze muss ein angemessener Teil in die Pflege fließen; bei
              Pflegegrad 4 und 5 bleiben davon mindestens 60 % frei (§§ 85, 87 SGB XII)<Q n={[18, 19]} />.
            </Text>
            <Text>
              Beim Vermögen bleiben 10.000 € Erspartes je Person geschützt, bei Ehepaaren also 20.000 €<Q n={[24, 32]} />. Das
              Gesetz schützt auch ein angemessenes Haus oder eine Eigentumswohnung. Dafür muss Ihre Mutter allein oder mit
              Angehörigen darin wohnen, und nach ihrem Tod sollen Angehörige darin wohnen (§ 90 SGB XII)<Q n={20} />. Ob die
              Immobilie angemessen ist, misst das Amt an der Zahl der Bewohner, an Größe, Ausstattung und Wert.
            </Text>
            <Text>
              <Hinweis /> Es besteht die Gefahr, dass das Amt das Haus nicht als geschützt ansieht, wenn Ihre Mutter allein
              darin lebt und erst später ein Kind einziehen soll, mit folgenden Konsequenzen für die Familie: Das Haus kann dann
              als Vermögen zählen, das für die Pflege einzusetzen ist. Nach dem Wortlaut des Gesetzes ist auch dieser Fall
              geschützt; wie das Amt ihn sieht, prüft es im Einzelfall. Klären Sie die Frage mit dem Amt oder bei einem
              Pflegestützpunkt, wenn Ihr Schreiben schon beim Amt liegt.
            </Text>
            <Text>
              Hilfe zu Hause hat Vorrang vor dem Heim (§ 13 SGB XII)<Q n={13} />. Auf einen Heimplatz darf das Amt nur
              verweisen, wenn Ihrer Mutter der Umzug zuzumuten ist und die Pflege zu Hause unverhältnismäßig mehr kostet. Die
              Zumutbarkeit prüft es zuerst; dabei zählen ihre persönlichen, familiären und örtlichen Umstände.
            </Text>
            <Kasten>
              <Text>
                <Hinweis /> Es besteht die Gefahr einer Rückforderung, wenn Ihre Mutter in den letzten zehn Jahren Geld oder eine
                Immobilie verschenkt hat, mit folgenden Konsequenzen für die Familie: Das Sozialamt kann das Geschenk von den
                Beschenkten zurückverlangen, soweit es selbst für die Pflege zahlt (§ 528 BGB)<Q n={28} />. Übliche Geschenke zu
                Geburtstagen oder Festen sind ausgenommen.
              </Text>
              <Text>
                <Hinweis /> Es besteht die Gefahr einer Rückzahlung aus dem Erbe, wenn das Sozialamt geholfen hat, mit folgenden
                Konsequenzen für die Familie: Die Erben ersetzen dem Amt aus dem Nachlass, auch aus dem geschützten Haus, was es
                in den letzten zehn Jahren gezahlt hat. Kleine Nachlässe bleiben frei, und für Angehörige, die mit Ihrer Mutter
                zusammengelebt und sie gepflegt haben, gilt ein höherer Freibetrag (§ 102 SGB XII)<Q n={23} />.
              </Text>
            </Kasten>

            <Zwischentitel>Das Sozialamt zahlt erst ab Ihrem Schreiben</Zwischentitel>
            <Text>
              Das Sozialamt zahlt erst ab dem Tag, an dem es von Ihrem Bedarf erfährt, nicht für die Zeit davor (§ 18 SGB
              XII)<Q n={14} />. Ein formloser Brief reicht dafür. Zuständig ist das Sozialamt der Stadt oder des Landkreises, in
              Bayern der Bezirk<Q n={30} />. Schicken Sie das Schreiben an ein anderes Sozialamt oder an Ihre Gemeinde, leitet
              diese Stelle es weiter. Dann zählt der Tag, an dem es bei dieser ersten Stelle ankam.
            </Text>
            <Text>
              Legen Sie dem Antrag ein Angebot mit dem Monatspreis bei. Bei Primundus sehen Sie Preis und Pflegekräfte sofort:
              den Monatspreis nach 2 Minuten im{' '}
              <a href={RECHNER} referrerPolicy="no-referrer-when-downgrade" className={QUELLE}>Kostenrechner</a>, danach im
              Kundenportal die Betreuungskräfte, die in Frage kommen, mit Foto, Erfahrung und Deutschniveau<P n={3} />. Einen
              Vertrag unterschreiben Sie erst, wenn Sie eine Betreuungskraft ausgewählt haben. Er ist täglich kündbar und wird
              taggenau abgerechnet. Welche Unterlagen das Amt sehen will, steht in der{' '}
              <a href="#checkliste" className={QUELLE}>Checkliste</a> weiter unten. Gegen den Bescheid können Sie Widerspruch
              einlegen; die Frist steht im Bescheid und beträgt in der Regel einen Monat<Q n={27} />.
            </Text>

            <Zwischentitel>Kinder zahlen erst über 100.000 € Jahreseinkommen</Zwischentitel>
            <Text>
              Zahlt das Sozialamt für Ihre Mutter, könnte es sich das Geld von unterhaltspflichtigen Kindern zurückholen. Seit
              2020 tut es das nur, wenn das jährliche Gesamteinkommen eines Kindes über 100.000 € liegt
              (Angehörigen-Entlastungsgesetz, § 94 SGB XII)<Q n={22} />. Die Grenze gilt für jedes Kind einzeln. Gezählt wird die
              Summe der Einkünfte nach Steuerrecht: der Lohn nach Abzug der Werbungskosten, dazu etwa Einkünfte aus Vermietung
              und andere Einkünfte<Q n={25} />.
            </Text>
            <Text>
              Das Amt geht davon aus, dass Ihr Einkommen unter der Grenze liegt. Es darf Ihre Mutter nach Hinweisen auf Ihr
              Einkommen fragen. Von Ihnen selbst verlangt es Auskunft erst, wenn es konkrete Anhaltspunkte für ein höheres
              Einkommen hat. Liegen Sie darunter, spielt auch Ihr Vermögen keine Rolle. Enkel zieht das Sozialamt nicht
              heran<Q n={22} />. Anders beim Ehepartner Ihrer Mutter: Sein Einkommen und Vermögen prüft das Amt von Anfang an
              mit<Q n={15} />.
            </Text>
          </Abschnitt>

          <Abschnitt id="pflegekasse" titel="Die Pflegekasse zahlt Pflegegeld und das Entlastungsbudget">
            <Text>
              Den Antrag auf einen Pflegegrad stellen Sie bei der Pflegekasse. Sie gehört zur Krankenkasse Ihrer Mutter
              <Q n={11} />, und Sie können den Antrag auch telefonisch stellen<Q n={29} />. Die Leistungen gelten ab dem Monat
              des Antrags, wenn der Bedarf da schon bestand (§ 33 SGB XI)<Q n={3} />. Rufen Sie also an, bevor alle Unterlagen
              beisammen sind. Mehr dazu: <a href="/pflegegrad-beantragen" className={QUELLE}>Pflegegrad beantragen</a>.
            </Text>
            <Text>
              Pflegegeld gibt es ab Pflegegrad 2 (§ 37 SGB XI)<Q n={5} />. Im Monat sind es 347 € bei Pflegegrad 2, 599 € bei
              Pflegegrad 3, 800 € bei Pflegegrad 4 und 990 € bei Pflegegrad 5. Ihre Mutter kann das Geld für die
              Betreuungskraft einsetzen. Wer Pflegegeld bekommt, muss einmal im Halbjahr einen Beratungsbesuch zu Hause abrufen;
              bei Pflegegrad 4 und 5 ist auf Wunsch ein Besuch im Vierteljahr möglich. Den Besuch macht ein Pflegedienst oder
              eine anerkannte Beratungsstelle.
            </Text>
            <Text>
              <Hinweis /> Es besteht die Gefahr einer Kürzung, wenn der Beratungsbesuch nicht abgerufen wird, mit folgenden
              Konsequenzen für die Familie: Die Pflegekasse kürzt das Pflegegeld und entzieht es im Wiederholungsfall (§ 37 Abs.
              6 SGB XI)<Q n={5} />.
            </Text>
            <Text>
              Bei der Kasse sind in der Regel Sie als pflegende Angehörige eingetragen. Sind Sie verhindert, etwa im Urlaub oder
              bei Krankheit, übernimmt die Kasse die Kosten einer Ersatzpflege für bis zu acht Wochen im Jahr. Dafür stehen bis
              zu 3.539 € im Jahr bereit, die sich Verhinderungs- und Kurzzeitpflege teilen (§§ 39, 42a SGB XI)<Q n={[7, 9]} />.
              Übernimmt in dieser Zeit die Betreuungskraft, kann die Kasse deren Rechnung erstatten. Klären Sie vorab, ob Ihre
              Kasse diesen Einsatz gelten lässt. Was Sie in einem Jahr nicht nutzen, verfällt. Mehr dazu:{' '}
              <a href="/verhinderungspflege" className={QUELLE}>Verhinderungspflege</a>.
            </Text>
            <Text>
              Bei Pflegegrad 1 gibt es weder Pflegegeld noch Entlastungsbudget, wohl aber den Entlastungsbetrag von 131 € im
              Monat<Q n={10} />. Unabhängig von der Betreuung zahlt die Kasse Pflegehilfsmittel zum Verbrauch wie
              Einmalhandschuhe bis 42 € im Monat. Für Umbauten in der Wohnung, etwa eine bodengleiche Dusche, kann sie bis zu
              4.180 € je Maßnahme zuschießen (§ 40 SGB XI)<Q n={8} />. In Bayern kommt ab Pflegegrad 2 das Landespflegegeld von
              500 € im Jahr dazu (Landesamt für Pflege)<Q n={31} />.
            </Text>
          </Abschnitt>

          <Abschnitt id="finanzamt" titel="Das Finanzamt zieht 20 % der Kosten von der Steuer ab">
            <Text>
              Für Pflege- und Betreuungsleistungen im Haushalt sinkt die Einkommensteuer um 20 % der Kosten, höchstens um 4.000 €
              im Jahr (§ 35a EStG)<Q n={26} />. Mit dem Monatspreis aus dem Beispiel ist diese Grenze erreicht. Sie brauchen
              eine Rechnung und müssen überweisen; bar bezahlte Rechnungen erkennt das Finanzamt nicht an.
            </Text>
            <Text>
              Die Ermäßigung geht von der Einkommensteuer ab. Sie wirkt also nur, soweit Einkommensteuer anfällt. Dieselben
              Kosten können Sie nicht zusätzlich als außergewöhnliche Belastung ansetzen. Die Beträge tragen Sie in die Anlage
              „Haushaltsnahe Aufwendungen“ ein, für das Jahr, in dem Sie gezahlt haben. Ob Sie als Tochter oder Sohn Rechnungen
              für die Betreuung Ihrer Eltern in Ihrer eigenen Steuererklärung ansetzen können, klärt eine Steuerberatung oder
              ein Lohnsteuerhilfeverein. Mehr dazu:{' '}
              <a href="/pflege-steuerlich-absetzen" className={QUELLE}>Pflege steuerlich absetzen</a>.
            </Text>
          </Abschnitt>

          <Abschnitt id="was-nicht-gezahlt" titel="Was die Kassen für die Betreuungskraft nicht zahlen">
            <Text>
              Die Krankenkasse bezahlt keine Betreuungskraft. Verordnet der Arzt Behandlungspflege, kommt dafür ein ambulanter
              Pflegedienst ins Haus und rechnet mit der Krankenkasse ab (§ 37 Abs. 2 SGB V)<Q n={12} />. Dazu gehören Spritzen,
              Verbände und das Stellen von Medikamenten. Diese Aufgaben gehören nicht zur Betreuungskraft, und das Pflegegeld
              bleibt davon unberührt.
            </Text>
            <Text>
              Den Entlastungsbetrag von 131 € im Monat zahlt die Pflegekasse zweckgebunden für Tages- oder Nachtpflege,
              Kurzzeitpflege, Pflegedienst oder anerkannte Alltagshilfen, in der Regel nicht für die Betreuungskraft (§ 45b SGB
              XI)<Q n={10} />. Eine Haushalts- oder Putzhilfe geht nur, wenn ihr Angebot nach Landesrecht anerkannt ist. Sie
              können den Betrag neben der Betreuung nutzen, etwa für Tage in der Tagespflege. Was Sie in einem Jahr nicht
              abrufen, können Sie bis zum 30. Juni des Folgejahres nachholen.
            </Text>
            <Text>
              Pflegesachleistungen sind Einsätze eines Pflegedienstes, die er direkt mit der Pflegekasse abrechnet. Das geht nur
              mit Pflegediensten oder einzelnen Pflegekräften, mit denen die Kasse einen Vertrag hat. Rechnet ein Pflegedienst
              zusätzlich solche Leistungen ab, sinkt das Pflegegeld um diesen Anteil (§§ 36, 38 SGB XI)<Q n={[4, 6]} />.
            </Text>
          </Abschnitt>

          <Abschnitt id="antraege" titel="Was Sie wann beantragen">
            <Schritte
              schritte={[
                {
                  title: 'Pflegegrad bei der Pflegekasse beantragen',
                  desc: <>Rufen Sie an oder schreiben Sie ein paar Zeilen. Die Kasse muss Ihnen innerhalb von zwei Wochen eine kostenlose Pflegeberatung ermöglichen, mit Termin oder Gutschein (§ 7b SGB XI)<Q n={1} />.</>,
                  tag: 'sofort',
                },
                {
                  title: 'Begutachtung vorbereiten',
                  desc: <>Zur ersten Begutachtung kommt der Medizinische Dienst nach Hause, bei Privatversicherten Medicproof. Seien Sie dabei und legen Sie Arztberichte und Medikamentenplan bereit. Den Bescheid muss die Kasse spätestens 25 Arbeitstage nach dem Antrag schicken, sonst zahlt sie in der Regel 70 € für jede angefangene Woche Verspätung (§ 18c SGB XI)<Q n={2} />.</>,
                  tag: 'Bescheid nach 25 Arbeitstagen',
                },
                {
                  title: 'Bescheid prüfen',
                  desc: <>Passt der Pflegegrad nicht, legen Sie innerhalb eines Monats Widerspruch ein (§ 84 SGG)<Q n={27} />. Das Gutachten schickt die Kasse mit. Mehr dazu: <a href="/pflegegrad-widerspruch-einlegen" className={QUELLE}>Widerspruch gegen den Pflegegrad</a>.</>,
                  tag: '1 Monat',
                },
                {
                  title: 'Sozialamt anschreiben, falls das Geld nicht reicht',
                  desc: <>Schreiben Sie dem Amt vor dem Start der Betreuung, denn es zahlt nicht rückwirkend (§ 18 SGB XII)<Q n={14} />.</>,
                  tag: 'vor Beginn',
                },
                {
                  title: 'Beratungsbesuch vereinbaren',
                  desc: <>Der Besuch ist einmal im Halbjahr Pflicht; der erste findet zu Hause statt (§ 37 Abs. 3 SGB XI)<Q n={5} />.</>,
                  tag: 'halbjährlich',
                },
                {
                  title: 'Verhinderungspflege abrechnen',
                  desc: <>Sammeln Sie die Rechnungen der Tage, an denen Sie verhindert waren, und reichen Sie sie bis Ende des folgenden Kalenderjahres ein (§ 39 SGB XI)<Q n={7} />.</>,
                  tag: 'bis Ende des Folgejahres',
                },
                {
                  title: 'Steuer eintragen',
                  desc: <>Tragen Sie die Rechnungsbeträge in die Steuererklärung des Jahres ein, in dem Sie gezahlt haben (§ 35a EStG)<Q n={26} />.</>,
                  tag: 'jährlich',
                },
              ]}
            />

            <Abschnitt id="checkliste" als="h3" titel="Checkliste: Diese Unterlagen brauchen Sie">
              <Ankreuzliste />
            </Abschnitt>
          </Abschnitt>

          <Stimmen eingebettet ids={STIMMEN_IDS} titel="Drei Familien über Kosten und Rechnung" />

          <Abschnitt id="haeufige-fragen-zur-kostenuebernahme" titel="Häufige Fragen zur Kostenübernahme">
            <Fragen fragen={FRAGEN} />
          </Abschnitt>

          <Abschnitt id="quellen" titel="Quellen">
            <Quellenkasten einleitung="Abrufdatum aller Links: siehe Datum oben." quellen={QUELLEN} angaben={ANGABEN} />
          </Abschnitt>

          {/* Verantwortung (Entwurf: Foto rund, Name verlinkt aufs Team). Die Zeile „Letzte Änderung: …“ des Entwurfs steht
              wortgleich in der Autorzeile oben („Zuletzt geändert am …: …“), damit sie nicht zweimal auf der Seite steht. */}
          <div className="flex flex-col gap-6 pt-16 md:pt-20">
            <section aria-labelledby="verantwortung-titel" className="rounded-[20px] bg-white p-6 shadow-lift md:p-8">
              <div className="flex items-start gap-4 md:gap-5">
                <Image
                  src="/images/marta-kapcio.jpg"
                  alt="Marta Kapcio, Pflegeberaterin bei Primundus"
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] flex-none rounded-full object-cover object-top"
                />
                <div className="min-w-0">
                  <h2 id="verantwortung-titel" className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink">
                    Wer diesen Ratgeber verantwortet
                  </h2>
                  <p className="mt-2 text-[17px] leading-[1.65] text-pm-body">
                    <a href="/ueber-uns#team" className={`font-semibold ${QUELLE}`}>Marta Kapcio</a> ist Pflegeberaterin bei
                    Primundus. Sie begleitet Familien von der ersten Frage zu Kosten und Zuschüssen bis zum Start der Betreuung.
                    Der Ratgeber ersetzt keine Rechts- oder Steuerberatung; verbindlich entscheiden Pflegekasse, Sozialamt und
                    Finanzamt.
                  </p>
                </div>
              </div>
            </section>
            <MehrDazu
              label="Weiterlesen:"
              links={[
                { href: '/kosten', text: 'Was kostet 24h-Pflege?' },
                { href: '/pflegegeld-und-24h-pflege-kombinieren', text: 'Pflegegeld & 24h-Pflege kombinieren' },
                { href: '/sozialhilfe-bei-pflegebedarf', text: 'Sozialhilfe bei Pflegebedarf' },
                { href: '/eigenanteil-24h-pflege-senken', text: 'Eigenanteil senken' },
              ]}
            />
          </div>

          <Weiterlesen aktuell="24-stunden-pflege-kostenuebernahme" variante="vorlage" />
        </RatgeberRumpf>

        <KontaktBand ohneBewertungen />
      </div>
    </>
  )
}
