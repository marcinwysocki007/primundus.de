import type { Metadata } from 'next'
import { KontaktBand } from '@/components/ArticleCTA'
import {
  Abschnitt, Fragen, Gegenueber, Gruppen, Kasten, Liste, RatgeberKopf, StandardUnterzeile, RatgeberRumpf, RechnerKasten, Tabelle, Text, Zwischentitel,
} from '@/components/vorlage/Ratgeber'
import { P, Q, Quellenkasten } from '@/components/vorlage/Quellen'
import { LeistungsAmpel } from '@/components/grafik/LeistungsAmpel'
import { ABLAUF_SCHRITTE, MustervertragZeile } from '@/components/vertrauen/Ablauf'
import { GARANTIE, Stimmen } from '@/components/vertrauen/Vertrauen'
import { ArticleProgressBar } from '@/components/ArticleProgressBar'
import { ArticleTOC } from '@/components/ArticleTOC'
import { aktualisiertAm } from '@/lib/lastmod'
import { ORG_ID, PERSON_MARTA_ID } from '@/lib/schema'

// Neufassung 28.11.2026 nach dem Google-Update vom November. Vorlage, Wortlaut 1:1:
// seo-reports/entwuerfe/24-stunden-pflege-2026-11-28.md (Prüfer-Runde 3 PASS, Hinweise eingearbeitet).
// Gliederung nach den Suchanteilen der Seite (24 Stunden 45 %, Erfahrungen/Test 24 %, Kosten 9 %): erst was „24 Stunden“
// heißt, für wen es passt, was die Betreuungskraft übernimmt und wo die Grenzen liegen, dann Erfahrungen, Kosten nur kurz
// mit Verweis auf /kosten. Sichtbar verantwortlich ist Marta Kapcio (Autorzeile, kein Prüfvermerk). Jede fremde Zahl hat
// eine verlinkte Quelle [n], eigene Angaben stehen als P1–P7 im Quellenkasten.
// Weggefallen gegenüber dem Stand vom 27.10.: Grafiken Beispieltag, ZuhauseQuote, KostenAufteilung, HeimVsZuhause und
// AblaufZeitstrahl (nannte noch „Bewerbungen am selben Werktag“), die Pflegegrad-Tabelle, die Heimtabelle, die
// „Mehr dazu“-Zeilen (ihre Ziele stehen jetzt in „Weitere Themen“, Gruppe „Mehr zum Thema“) und 9 Standardzitate am Ende.

const AKTUALISIERT = aktualisiertAm('24-stunden-pflege', '11. Dezember 2026')
const RECHNER_SEITE = 'https://kostenrechner.primundus.de/?start=1&src=apex-24-stunden-pflege'
const MUSTERVERTRAG = 'https://kundenportal.primundus.de/primundus-mustervertrag.pdf'
const CHECKLISTE_PDF = '/downloads/checkliste-vor-dem-start-24-stunden-pflege.pdf'
const H1 = '24-Stunden-Pflege zu Hause: wo die Grenzen liegen, was sie kostet und welche Erfahrungen Familien machen'

const SECTIONS = [
  { id: 'bedeutung', title: 'Was „24 Stunden“ heißt' },
  { id: 'fuer-wen', title: 'Für wen 24-Stunden-Pflege passt' },
  { id: 'aufgaben', title: 'Was die Betreuungskraft übernimmt' },
  { id: 'grenzen', title: 'Die Grenzen der 24-Stunden-Pflege' },
  { id: 'erfahrungen', title: 'Erfahrungen & Testsieger' },
  { id: 'wer-kommt', title: 'Wer zu Ihnen kommt' },
  { id: 'ablauf', title: 'So beginnt die Betreuung' },
  { id: 'kosten', title: 'Was 24-Stunden-Pflege kostet' },
  { id: 'checkliste', title: 'Checkliste vor dem Start' },
  { id: 'faq', title: 'Häufige Fragen' },
  { id: 'quellen', title: 'Quellen' },
  { id: 'themen', title: 'Weitere Themen' },
]

export const metadata: Metadata = {
  title: '24-Stunden-Pflege zu Hause: Grenzen, Kosten, Erfahrungen',
  description: 'Eine Betreuungskraft zieht ein und hilft im Alltag. Hier steht auch, was sie nicht leisten kann, und was Familien erleben. 6× Testsieger Die Welt.',
  alternates: { canonical: 'https://primundus.de/24-stunden-pflege' },
  openGraph: {
    title: '24-Stunden-Pflege zu Hause: Grenzen, Kosten, Erfahrungen',
    description: 'Eine Betreuungskraft zieht ein und hilft im Alltag. Hier steht auch, was sie nicht leisten kann, und was Familien erleben. 6× Testsieger Die Welt.',
    url: 'https://primundus.de/24-stunden-pflege',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: '/images/primundus_logo_header.webp' }],
  },
}

// Sichtbarer FAQ-Block und FAQPage-Schema aus derselben Liste (Wortlaut = Entwurf, Abschnitt „FAQ-Schema“)
const FRAGEN = [
  { q: 'Arbeitet eine 24-Stunden-Pflegekraft rund um die Uhr?', a: 'Nein, sie arbeitet nicht rund um die Uhr. Die Betreuungskraft wohnt im Haushalt und ist bei Bedarf auch nachts da. Der Vertrag mit Primundus begrenzt ihre Arbeitszeit; außerhalb der Arbeitszeit kann sie das Haus verlassen. Den Tag richtet sie nach den Gewohnheiten Ihres Angehörigen ein und bespricht ihn mit Ihnen. Braucht Ihr Angehöriger regelmäßig nachts Hilfe, muss das ausgeglichen werden; es fließt in den Preis ein.' },
  { q: 'Wofür ist Primundus Testsieger?', a: 'Für den Kundenservice: DIE WELT hat Primundus sechs Jahre in Folge als Testsieger ausgezeichnet. Grundlage ist die jährliche Service-Studie von DIE WELT und der ServiceValue GmbH, in der Kundinnen und Kunden den erlebten Kundenservice bewerten. Siegel und Veröffentlichung finden Sie auf unserer Seite zur Auszeichnung. Was Familien über ihre Betreuung schreiben, lesen Sie auf der Seite Erfahrungen, auch die kritischen Bewertungen.' },
  { q: 'Was kostet eine 24-Stunden-Pflege?', a: 'Bei Primundus kostet die Betreuung einer Person ab 2.150 € im Monat, ohne Vermittlungsgebühr. Bei Pflegegrad 3 bleiben nach Pflegegeld, Entlastungsbudget und Steuerermäßigung ab ca. 923 € im Monat. Dazu kommen An- und Abreise mit 125 € je Strecke, Kost und Logis und an neun Feiertagen im Jahr der doppelte Tagessatz. Ihren Preis zeigt der Kostenrechner in 2 Minuten.' },
  { q: 'Was zahlen Pflegekasse und Krankenkasse bei 24-Stunden-Pflege zu Hause?', a: 'Die Krankenkasse zahlt für die Betreuung nichts. Sie zahlt Behandlungspflege wie Spritzen oder Verbände, die ein Pflegedienst auf ärztliche Verordnung erbringt. Die Pflegekasse zahlt ab Pflegegrad 2 Pflegegeld von 347 bis 990 € im Monat. Erkennt sie den Einsatz als Verhinderungspflege an, kommen bis zu 3.539 € Entlastungsbudget im Jahr dazu. Außerdem senkt die Steuerermäßigung von 20 %, höchstens 4.000 € im Jahr, den Eigenanteil.' },
  { q: 'Welche Voraussetzungen braucht eine 24-Stunden-Pflege zu Hause?', a: 'Sie brauchen ein freies Zimmer für die Betreuungskraft: möbliert, beheizt, abschließbar und mit Fenster. Dazu kommen Küche und Bad zur Mitbenutzung und Verpflegung; WLAN für den Kontakt nach Hause ist gern gesehen. Ein Pflegegrad ist keine Voraussetzung, Pflegegeld zahlt die Pflegekasse aber erst ab Pflegegrad 2. Ihr Angehöriger sollte bereit sein, einen Menschen im Haus zu haben.' },
  { q: 'Welche Nachteile hat die 24-Stunden-Pflege?', a: 'Sie hat Grenzen, die für jede Betreuungskraft im Haushalt gelten. Spritzen, Insulin oder Wundversorgung übernimmt zusätzlich ein Pflegedienst. Braucht Ihr Angehöriger jemanden, der die ganze Nacht wach bleibt, reicht eine Betreuungskraft nicht. Sie hat freie Zeit, die sie auch außer Haus verbringen kann. Die Betreuungskräfte wechseln sich in der Regel alle 6–8 Wochen ab, und Sie wählen jedes Mal selbst aus. Ihr Angehöriger teilt Küche und Bad mit jemandem, den er erst kennenlernt, und Sie brauchen ein freies Zimmer.' },
  { q: 'Ist 24-Stunden-Pflege legal?', a: 'Ja, wenn das Beschäftigungsmodell stimmt. Bei Primundus sind die Betreuungskräfte bei der PRIMUNDUS Sp. z o.o. angestellt und nach Deutschland entsandt; die A1-Bescheinigung belegt, dass sie in Polen sozialversichert sind. Sie als Familie werden nicht Arbeitgeber. Wohnt eine selbstständige Kraft bei Ihnen und arbeitet nach Ihren Vorgaben, besteht die Gefahr der Scheinselbstständigkeit; die Familie müsste dann Sozialversicherungsbeiträge nachzahlen.' },
  { q: 'Wie schnell kann eine 24-Stunden-Pflege beginnen?', a: 'Eine Anreise ist in 3 Tagen möglich. Preis und passende Betreuungskräfte sehen Sie sofort, nachdem Sie im Kostenrechner ein paar Fragen beantwortet haben. Den Vertrag schließen Sie erst, wenn Sie eine Betreuungskraft ausgewählt haben. Kommt Ihr Angehöriger aus dem Krankenhaus, sprechen Sie früh mit dem Sozialdienst der Klinik über den Entlassungstag.' },
]

const schemaMarkup = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: H1,
    author: { '@id': PERSON_MARTA_ID },
    publisher: { '@id': ORG_ID },
    // Erster Stand der Seite im Repository (Initial commit a44bb5a0)
    datePublished: '2026-05-26',
    dateModified: AKTUALISIERT.iso,
    mainEntityOfPage: 'https://primundus.de/24-stunden-pflege',
    inLanguage: 'de-DE',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '24-Stunden-Pflege',
    provider: { '@id': ORG_ID },
    description: '24-Stunden-Betreuung zu Hause durch eigene, bei Primundus angestellte Betreuungskräfte im Entsendemodell mit A1-Bescheinigung. Täglich kündbar, taggenaue Abrechnung, Anreise in 3 Tagen möglich.',
    areaServed: 'DE',
    serviceType: '24-Stunden-Pflege',
    offers: { '@type': 'Offer', priceRange: 'ab 2150 €/Monat' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://primundus.de/' },
      { '@type': 'ListItem', position: 2, name: '24-Stunden-Pflege', item: 'https://primundus.de/24-stunden-pflege' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAGEN.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

const LINK = 'text-pm-taupe-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors'

// Antwort direkt unter der H1 (Platz `nachTitel`, Schrift wie die Unterzeile)
// Antwort-Absatz unter dem Knopf (28.11.2026): Martins Regel vom 23.09. „Knopf, Gesichter, Sterne direkt unter der H1“.
// Über dem Knopf schob die doppelt so lange Antwort ihn am iPhone 13 auf ca. 660 px, beim Erstbesuch unter die
// Cookie-Leiste (553 px). Wortlaut unverändert, nur die Reihenfolge.
const ANTWORT = (
  <>
    Bei der 24-Stunden-Pflege zieht eine Betreuungskraft zu Ihrem Angehörigen und lebt mit im Haushalt. Sie hilft beim
    Waschen, Anziehen und Essen, führt den Haushalt und ist bei Bedarf auch nachts da, arbeitet aber nicht rund um die Uhr.
    Spritzen, Verbände und andere Behandlungspflege übernimmt weiter ein Pflegedienst.
  </>
)

// „Auf einen Blick“ als Inhaltsverzeichnis: je Zeile Grund + Sprung (Reihenfolge wie im Entwurf)
const BLICK = [
  { href: '#fuer-wen', titel: 'Für wen', text: 'Passt, wenn Ihr Angehöriger zu Hause bleiben will und über den Tag verteilt Hilfe braucht.' },
  { href: '#aufgaben', titel: 'Aufgaben', text: 'Übernimmt Körperpflege, Haushalt und Begleitung, keine Spritzen und Verbände.' },
  { href: '#grenzen', titel: 'Grenzen', text: 'Fachpflege bleibt beim Pflegedienst, nachts hilft sie nur bei Bedarf, die Betreuungskraft wechselt regelmäßig.' },
  { href: '#erfahrungen', titel: 'Erfahrungen', text: '6× Testsieger DIE WELT; Bewertungen von Familien im Wortlaut, auch kritische.' },
  { href: '#kosten', titel: 'Kosten', text: 'Kostet ab 2.150 € im Monat. Bei Pflegegrad 3 bleiben nach Pflegegeld, Entlastungsbudget und Steuerermäßigung ab ca. 923 €.' },
  { href: '#ablauf', titel: 'Ablauf', text: 'Preis und passende Pflegekräfte sehen Sie sofort, Anreise in 3 Tagen möglich.' },
]

// Die drei Zitate aus „Zitate mit Herkunft“ (lib/bewertungen-direkt.ts), Wortlaut kommt aus der Quelle
const STIMMEN_IDS = ['k-20260416-barbara', 'k-20260512-martin', 'k-20260508-robert']

// Checkliste „Vor dem Start“: EINE Liste für den Abschnitt und das PDF (public/downloads/checkliste-vor-dem-start-
// 24-stunden-pflege.pdf wird aus genau diesen Einträgen erzeugt). Text ohne Schlusspunkt, der Punkt steht hinter dem
// Quellenverweis wie im Entwurf („… ab dem Monat des Antrags [5].“).
const CHECKLISTE: { titel: string; punkte: { text: string; quelle?: number }[] }[] = [
  {
    titel: 'Zimmer und Haushalt',
    punkte: [
      { text: 'Zimmer vorbereiten: Bett, Schrank, Tisch, abschließbare Tür, Heizung, Fenster' },
      { text: 'WLAN-Zugang aufschreiben' },
      { text: 'Hausschlüssel bereitlegen und festlegen, wie das Haushaltsgeld läuft: wer einkauft und wie abgerechnet wird' },
    ],
  },
  {
    titel: 'Gesundheit',
    punkte: [
      { text: 'Notfallblatt an den Kühlschrank: Hausärztin, Pflegedienst, Angehörige, Medikamentenplan' },
      { text: 'Braucht Ihr Angehöriger Spritzen oder Verbände, holen Sie die Verordnung beim Arzt und beauftragen einen Pflegedienst' },
      { text: 'Pflegehilfsmittel wie Pflegebett oder Hausnotruf bei der Pflegekasse beantragen' },
    ],
  },
  {
    titel: 'Geld und Anträge',
    punkte: [
      { text: 'Pflegegrad beantragen, falls noch keiner da ist. Die Kasse zahlt frühestens ab dem Monat des Antrags', quelle: 5 },
      { text: 'Bei der Pflegekasse fragen, ob sie den Einsatz als Verhinderungspflege anerkennt, und die Rechnungen sammeln. Die Erstattung beantragen Sie bis zum Ende des folgenden Jahres', quelle: 2 },
      { text: 'Beratungsbesuch einplanen: Wer Pflegegeld bekommt, braucht ihn einmal im Halbjahr, sonst kann die Kasse das Pflegegeld kürzen', quelle: 1 },
      { text: 'Rechnungen per Überweisung bezahlen und aufheben. Nur dann gilt die Steuerermäßigung', quelle: 7 },
    ],
  },
  {
    titel: 'Menschen',
    punkte: [
      { text: 'Vorher mit Ihrem Angehörigen sprechen und ihm das Profil der Betreuungskraft zeigen' },
      { text: 'Gewohnheiten Ihres Angehörigen aufschreiben: Aufstehen, Essen, was beruhigt und was aufregt' },
      { text: 'Am ersten Tag ist jemand aus der Familie da' },
    ],
  },
]

const QUELLEN = [
  { titel: '§ 37 SGB XI, Pflegegeld und Beratungsbesuch', href: 'https://www.gesetze-im-internet.de/sgb_11/__37.html' },
  { titel: '§ 39 SGB XI, Verhinderungspflege', href: 'https://www.gesetze-im-internet.de/sgb_11/__39.html' },
  { titel: '§ 42a SGB XI, Gemeinsamer Jahresbetrag (Entlastungsbudget)', href: 'https://www.gesetze-im-internet.de/sgb_11/__42a.html' },
  { titel: '§ 41 SGB XI, Tages- und Nachtpflege', href: 'https://www.gesetze-im-internet.de/sgb_11/__41.html' },
  { titel: '§ 33 SGB XI, Beginn der Leistungen ab Antrag', href: 'https://www.gesetze-im-internet.de/sgb_11/__33.html' },
  { titel: '§ 37 SGB V, Häusliche Krankenpflege', href: 'https://www.gesetze-im-internet.de/sgb_5/__37.html' },
  { titel: '§ 35a EStG, Steuerermäßigung für haushaltsnahe Dienstleistungen', href: 'https://www.gesetze-im-internet.de/estg/__35a.html' },
  { titel: 'Bundesgesundheitsministerium: Leistungen der Pflegeversicherung im Überblick', href: 'https://www.bundesgesundheitsministerium.de/themen/pflege/online-ratgeber-pflege/leistungen-der-pflegeversicherung/leistungen-im-ueberblick' },
  { titel: 'Bundesgesundheitsministerium: Rechtskonforme Betreuung in den eigenen vier Wänden. Regelungen für die Betreuung in häuslicher Gemeinschaft (24-Stunden-Betreuung), Rechtsgutachten, Stand August 2019', href: 'https://www.bundesgesundheitsministerium.de/service/publikationen/details/rechtskonforme-betreuung-in-den-eigenen-vier-waenden-regelungen-fuer-die-betreuung-in-haeuslicher-gemeinschaft-24-stunden-betreuung' },
  { titel: 'Verband der Ersatzkassen (vdek): Eigenanteile im Pflegeheim, Auswertung vom 1. Juli 2026', href: 'https://www.vdek.com/presse/pressemitteilungen/2026/stationaere-pflege-eigenanteile-juli-2026.html' },
]

// Eigenangaben E1–E7 des Entwurfs, auf der Seite P1–P7. Interne Ziele ohne neues Fenster (eigene Links im Titel).
const ANGABEN = [
  { titel: 'Kostenrechner: Grundpreis ab 2.150 € im Monat, Beispielrechnung', href: RECHNER_SEITE },
  { titel: 'Mustervertrag (PDF): Leistungsumfang (Anlage 2), Zimmer (§ 2), Ersatz bei Verhinderung (§ 1 Nr. 4), Arbeitszeit und freie Zeit (§ 1 Nr. 9), Krankheitstage (§ 4 Nr. 6), Reisekosten und Feiertage (§ 4), Sozialversicherung in Polen (§ 9)', href: MUSTERVERTRAG },
  { titel: <a href="/erfahrungen" className={LINK}>Bewertungen von Familien, im Wortlaut mit Herkunft und Datum</a> },
  {
    titel: (
      <>
        <a href="/testsieger-24-stunden-pflege" className={LINK}>Auszeichnung DIE WELT</a> und{' '}
        <a href="/downloads/die-welt-service-champions-2021.pdf" className={LINK}>Veröffentlichung</a>
      </>
    ),
  },
  { titel: 'Unternehmensangaben: über 20 Jahre Erfahrung, über 60.000 Einsätze' },
  { titel: 'Unsere Zusage zum Ersatz: Passt die Betreuungskraft nicht, stellen wir schnellstmöglich Ersatz, in der Regel innerhalb von 3 Tagen' },
  { titel: 'Ablauf bei Primundus: Preis in 2 Minuten im Kostenrechner, Bewerbungen innerhalb von 60 Minuten, Anreise in 3 Tagen möglich, in der Regel direkt bis zu Ihnen nach Hause gebracht, Erreichbarkeit an 7 Tagen von 8 bis 20 Uhr' },
]

// Vollständig wie live (16 Links) plus /rechtssicher in „Pflegekräfte“ und die Gruppe „Mehr zum Thema“ mit den zehn
// Zielen der bisherigen „Mehr dazu“-Zeilen, Ankertexte wie dort (Memory interne-linklisten-nicht-kuerzen).
const THEMEN = [
  {
    title: 'Grundlagen',
    links: [
      { href: '/was-ist-24-stunden-pflege', text: 'Was ist 24h-Pflege?' },
      { href: '/wann-brauche-ich-24h-pflege', text: 'Wann brauche ich 24h-Pflege?' },
      { href: '/vorteile-24h-pflege', text: 'Vorteile der 24h-Pflege' },
      { href: '/nachteile-24h-pflege', text: 'Nachteile ehrlich betrachtet' },
    ],
  },
  {
    title: 'Ablauf & Organisation',
    links: [
      { href: '/ablauf', text: 'So läuft es ab' },
      { href: '/24h-pflege-organisieren', text: '24h-Pflege organisieren' },
      { href: '/pflegekraft-finden', text: 'Pflegekraft finden' },
      { href: '/checkliste-pflegekraft-einstellen', text: 'Checkliste: Pflegekraft einstellen' },
    ],
  },
  {
    title: 'Vergleiche',
    links: [
      { href: '/24h-pflege-vs-pflegeheim', text: '24h-Pflege oder Pflegeheim' },
      { href: '/24h-pflege-vs-ambulante-pflege', text: '24h-Pflege oder ambulante Pflege' },
      { href: '/selbst-pflegen-oder-24h-pflege', text: 'Selbst pflegen oder 24h-Pflege?' },
      { href: '/tagespflege-vs-24h-betreuung', text: 'Tagespflege oder 24h-Betreuung' },
    ],
  },
  {
    title: 'Pflegekräfte',
    links: [
      { href: '/pflegekraft-aus-polen', text: 'Pflegekraft aus Polen' },
      { href: '/pflegekraft-aus-rumaenien', text: 'Pflegekraft aus Rumänien' },
      { href: '/pflegekraft-aus-bulgarien', text: 'Pflegekraft aus Bulgarien' },
      { href: '/eu-pflegekraft-rechte-pflichten', text: 'EU-Pflegekraft: Rechte & Pflichten' },
      { href: '/rechtssicher', text: 'Rechtssicherheit und Entsendemodell' },
    ],
  },
  {
    title: 'Mehr zum Thema',
    links: [
      { href: '/demenz-pflege-zuhause', text: 'Demenzbetreuung zu Hause' },
      { href: '/pflege-nach-op', text: 'Pflege nach einer Operation' },
      { href: '/pflegedienst-oder-24h-kraft', text: 'Pflegedienst oder Betreuungskraft?' },
      { href: '/leistungen', text: 'Alle Leistungen im Detail' },
      { href: '/pflegekraft-legal-beschaeftigen', text: 'Pflegekraft legal beschäftigen' },
      { href: '/finanzierung', text: 'Alle Kassenzuschüsse 2026' },
      { href: '/pflegegeld-und-24h-pflege-kombinieren', text: 'Pflegegeld und 24h-Pflege kombinieren' },
      { href: '/qualitaet', text: 'Wie wir Betreuungskräfte auswählen' },
      { href: '/anbieter-vergleich', text: '24h-Pflege-Anbieter im Vergleich 2026' },
      { href: '/24-stunden-pflege-wirkliche-kosten', text: 'Die ehrliche Gesamtrechnung' },
    ],
  },
]

// Die drei Schritte des Rechners (ABLAUF_SCHRITTE, Wortlaut wie im Kostenrechner) in der Form von AblaufListe, dazu der
// Verweis P7 hinter Schritt 2 und 3, den AblaufListe nicht kennt. Der Wortlaut kommt weiter nur aus ABLAUF_SCHRITTE.
function Ablaufschritte() {
  return (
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
            <div className={`min-w-0 flex-1 pt-2 md:pt-3 ${letzter ? '' : 'pb-9'}`}>
              <p className="text-[19px] font-bold leading-[1.3] tracking-[-0.015em] text-pm-ink">{s.titel}</p>
              {s.text ? (
                <p className="mt-2 text-[16.5px] leading-[1.6] text-pm-body">
                  {s.text}
                  {i > 0 ? <P n={7} /> : null}
                </p>
              ) : null}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

// Checkliste zum Abhaken: Aufbau wie `Gruppen`, aber leere Kästchen statt Häkchen (noch nichts erledigt)
function Ankreuzliste() {
  return (
    <div className="border-t border-pm-line">
      {CHECKLISTE.map((g) => (
        <div key={g.titel} className="py-5 border-b border-pm-line md:grid md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8">
          <h3 className="text-[18px] font-bold leading-[1.35] tracking-[-0.015em] text-pm-ink">{g.titel}</h3>
          <ul className="mt-2 md:mt-0 grid gap-2.5">
            {g.punkte.map((p) => (
              <li key={p.text} className="flex gap-3 text-[17px] leading-[1.6] text-pm-body">
                <span aria-hidden="true" className="mt-[4px] h-[19px] w-[19px] flex-none rounded-[5px] border-2 border-pm-taupe bg-white" />
                <span className="min-w-0">
                  {p.text}
                  {p.quelle ? <Q n={p.quelle} /> : null}.
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export default function VierUndZwanzigStundenPflege() {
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
            { label: '24-Stunden-Pflege' },
          ]}
          augenbraue="6× Testsieger DIE WELT"
          titel={H1}
          unterzeile={<StandardUnterzeile />}
          einleitungTitel="Was ist 24-Stunden-Pflege?"
          einleitung={ANTWORT}
          aktualisiert={AKTUALISIERT.sichtbar}
          lesezeit="13 Min."
          autor={{ geaendert: 'Seite neu gegliedert, neu sind die Abschnitte zu Grenzen und Erfahrungen, die Checkliste und die verlinkten Quellen.' }}
          knopf={{ href: RECHNER_SEITE, text: 'Preis & Pflegekräfte ansehen' }}
          knopfOben
          blickTitel="Auf einen Blick"
          blickVerweise={BLICK}
        />

        <RatgeberRumpf abschnitte={SECTIONS}>
          <Abschnitt id="bedeutung" titel="Was „24 Stunden“ bei der Betreuung zu Hause heißt">
            <Text>
              „24 Stunden“ beschreibt das Wohnen: Die Betreuungskraft lebt bei Ihrem Angehörigen. Der Vertrag mit Primundus
              begrenzt ihre Arbeitszeit, und außerhalb der Arbeitszeit kann sie das Haus verlassen<P n={2} />.
            </Text>
            <Text>
              Die Betreuungskraft richtet den Tag nach den Gewohnheiten Ihres Angehörigen ein und bespricht ihn mit Ihnen. Ein
              Tag kann zum Beispiel so aussehen: Hilfe beim Aufstehen und Waschen am Morgen, Haushalt und Einkauf am Vormittag,
              Mittagsruhe Ihres Angehörigen, Spaziergang und Gesellschaft am Abend.
            </Text>
            <Text>
              Nachts schläft die Betreuungskraft in ihrem Zimmer. Ruft Ihr Angehöriger, steht sie auf. Braucht er regelmäßig
              nachts Hilfe, muss das ausgeglichen werden. Sagen Sie es bei der Preisberechnung, es fließt in den Preis ein.
            </Text>
            <Zwischentitel>Andere Namen: Live-in-Betreuung, Betreuung in häuslicher Gemeinschaft</Zwischentitel>
            <Text>
              Üblich sind auch die Namen Live-in-Betreuung und Betreuung in häuslicher Gemeinschaft. Den zweiten verwendet zum
              Beispiel eine Veröffentlichung des Bundesgesundheitsministeriums<Q n={9} />. Gemeint ist dasselbe: Eine
              Betreuungskraft lebt im Haushalt und hilft im Alltag.
            </Text>
            <Text>
              Das Wort „Pflege“ ist dabei ungenau. Die Betreuungskraft übernimmt Grundpflege wie Waschen und Anziehen.
              Fachpflege wie Wundversorgung oder Spritzen gehört in die Hand einer Pflegefachkraft vom Pflegedienst.
            </Text>
          </Abschnitt>

          <Abschnitt id="fuer-wen" titel="Für wen 24-Stunden-Pflege passt: Hilfe über den Tag und ein freies Zimmer">
            <Text>
              24-Stunden-Pflege passt, wenn Ihr Angehöriger zu Hause bleiben möchte und über den Tag verteilt Hilfe braucht.
              Einen Pflegegrad braucht es dafür nicht. Pflegegeld und Entlastungsbudget, die den Eigenanteil senken, zahlt die
              Pflegekasse aber erst ab Pflegegrad 2<Q n={1} /> <Q n={3} />.
            </Text>
            <Kasten augenbraue="Beispiele" titel="So kann die Lage zu Hause aussehen">
              <Liste
                punkte={[
                  'Ihr Vater kommt nach einem Schlaganfall aus dem Krankenhaus. Er kann noch nicht allein aufstehen und braucht Begleitung zu Arzt und Therapie.',
                  'Ihre Mutter hat Demenz. Sie vergisst zu essen, findet Dinge in der Küche nicht mehr und wird abends unruhig, wenn sie allein ist.',
                  'Ihre Eltern leben zusammen, und einer pflegt den anderen, bis die Kraft nicht mehr reicht. Eine Betreuungskraft kann beide unterstützen; eine zweite Person verändert den Preis.',
                  'Sie arbeiten oder wohnen weit weg. Der Pflegedienst kommt morgens und abends für kurze Zeit, dazwischen ist niemand da.',
                ]}
              />
              <p className="text-[14px] leading-[1.5] text-pm-mute">Beispiele zur Veranschaulichung, keine echten Familien.</p>
            </Kasten>
            {/* Ohne Grün: Grün steht auf primundus.de nur für „Pflegesituation vervollständigen“ */}
            <Gegenueber
              seiten={[
                {
                  titel: 'Das braucht es zu Hause',
                  ton: 'taupe',
                  punkte: [
                    'Ein eigenes Zimmer für die Betreuungskraft: möbliert, beheizt, abschließbar, mit Fenster',
                    'Küche und Bad zur Mitbenutzung; WLAN für den Kontakt nach Hause ist gern gesehen',
                    'Unterkunft und Verpflegung stellen Sie, wie für einen Mitbewohner',
                    'Ihr Angehöriger ist bereit, einen Menschen im Haus zu haben',
                  ],
                },
                {
                  titel: 'Dafür reicht eine Betreuungskraft nicht',
                  ton: 'koralle',
                  punkte: [
                    'Intensivpflege, etwa mit Beatmung, oder Fachpflege über viele Stunden am Tag',
                    'Aufsicht ohne Pause, etwa bei Weglauftendenz: Das leistet kein einzelner Mensch',
                    'Haushalte ohne freies Zimmer',
                    'Ihr Angehöriger möchte ausdrücklich ins Heim',
                  ],
                },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="aufgaben" titel="Was die Betreuungskraft übernimmt: Haushalt und Grundpflege, keine Spritzen">
            <Text>
              Was zur Betreuung gehört, steht in Anlage 2 unseres Mustervertrags<P n={2} />. Den größeren Teil der Zeit nehmen
              Haushalt und Alltag ein, Grundpflege kommt dazu. Behandlungspflege schließt der Vertrag aus.
            </Text>
            <LeistungsAmpel />
            <Text>
              Behandlungspflege verordnet die Ärztin oder der Arzt. Die Krankenkasse zahlt sie als häusliche Krankenpflege, ein
              Pflegedienst führt sie aus<Q n={6} />. Das Pflegegeld bekommt Ihr Angehöriger trotzdem weiter in voller Höhe.
              Beides lässt sich gut verbinden: Der Pflegedienst kommt für den Verband, die Betreuungskraft hilft im übrigen
              Alltag.
            </Text>
          </Abschnitt>

          <Abschnitt id="grenzen" titel="Die Grenzen der 24-Stunden-Pflege: Fachpflege, Nächte, Wechsel">
            <Text>Diese Grenzen gelten für jede Betreuungskraft, die im Haushalt lebt, auch für unsere.</Text>
            <Zwischentitel>Fachpflege bleibt beim Pflegedienst</Zwischentitel>
            <Text>
              Braucht Ihr Angehöriger jeden Tag Spritzen, Insulin oder Wundversorgung, kommt dafür zusätzlich ein Pflegedienst.
              Bei sehr hohem medizinischem Bedarf, etwa mit Beatmung, braucht er Fachpflege über viele Stunden am Tag. Das
              leistet ein Intensivpflegedienst oder ein Pflegeheim.
            </Text>
            <Zwischentitel>Nachts bleibt sie nicht wach</Zwischentitel>
            <Text>
              Braucht Ihr Angehöriger jemanden, der die ganze Nacht wach bleibt, reicht eine Betreuungskraft nicht. Eine
              Nachtpflege in einer Einrichtung kann die Betreuung dann ergänzen. Tages- und Nachtpflege zahlt die Pflegekasse ab
              Pflegegrad 2 zusätzlich, ohne das Pflegegeld zu kürzen<Q n={4} />.
            </Text>
            <Zwischentitel>Tagsüber hat sie freie Zeit</Zwischentitel>
            <Text>
              Die Betreuungskraft hat freie Zeit, die sie auch außer Haus verbringen kann<P n={2} />. Muss Ihr Angehöriger
              ständig beaufsichtigt werden, etwa bei Demenz mit Weglauftendenz, braucht es für diese Stunden eine zweite Lösung,
              zum Beispiel Angehörige oder eine Tagespflege.
            </Text>
            <Zwischentitel>Wechsel alle 6–8 Wochen</Zwischentitel>
            <Text>Die Betreuungskräfte wechseln sich in der Regel alle 6–8 Wochen ab, und Sie wählen jedes Mal selbst aus.</Text>
            <Zwischentitel>Die ersten Tage sind für beide neu</Zwischentitel>
            <Text>
              Ihr Angehöriger teilt Küche und Bad mit jemandem, den er erst kennenlernt. Die ersten Tage können für beide
              ungewohnt sein. Auch die Verständigung braucht Zeit: Wie gut eine Betreuungskraft Deutsch spricht, steht als Stufe
              in ihrem Profil, und besseres Deutsch fließt in den Preis ein.
            </Text>
            <Zwischentitel>Wenn es nicht passt</Zwischentitel>
            <Text>
              Wird die Betreuungskraft krank, stellen wir schnellstmöglich Ersatz, in der Regel innerhalb von 3 Tagen. Die
              Krankheitstage berechnen wir nicht<P n={2} />. Passt sie nicht zu Ihrem Angehörigen, gilt dasselbe: Ersatz
              schnellstmöglich, in der Regel innerhalb von 3 Tagen<P n={6} />. Kündigen können Sie täglich, ein Anruf genügt.
            </Text>
          </Abschnitt>

          <Abschnitt id="erfahrungen" titel="Erfahrungen von Familien und 6× Testsieger DIE WELT">
            <Text>
              Auf unserer Seite <a href="/erfahrungen" className={LINK}>Erfahrungen</a> lesen Sie jede Bewertung im Wortlaut,
              auch die kritischen: Rückmeldungen, die Familien direkt an uns geschickt haben, und Google-Rezensionen<P n={3} />.
              Drei davon passen zu den Fragen auf dieser Seite.
            </Text>
            <Stimmen eingebettet ids={STIMMEN_IDS} />
            <Zwischentitel>6× in Folge ausgezeichnet</Zwischentitel>
            <Text>
              DIE WELT hat Primundus sechs Jahre in Folge ausgezeichnet: 2021, 2022, 2023, 2024, 2025 und 2026. Vergeben wird
              die Auszeichnung gemeinsam mit der ServiceValue GmbH, auf Grundlage von Kundenurteilen zum erlebten
              Kundenservice<P n={4} />. Siegel und Veröffentlichung finden Sie auf der{' '}
              <a href="/testsieger-24-stunden-pflege" className={LINK}>Seite zur Auszeichnung</a>.
            </Text>
          </Abschnitt>

          <Abschnitt id="wer-kommt" titel="Wer zu Ihnen kommt: bei uns angestellt, aus Polen, dort sozialversichert">
            <Text>
              Unsere Betreuungskräfte kommen aus Polen. Sie sind bei der PRIMUNDUS Sp.&nbsp;z&nbsp;o.o. in Warschau angestellt,
              unserem Unternehmen, und werden von dort zu Ihnen entsandt. Zwischen Ihnen und der Betreuungskraft steht kein
              Vermittler. Sie schließen einen Vertrag mit uns und werden nicht Arbeitgeber. Die A1-Bescheinigung belegt, dass die
              Betreuungskraft in Polen sozialversichert ist<P n={2} />.
            </Text>
            <Text>
              Bevor Sie sich entscheiden, sehen Sie im Profil jeder Betreuungskraft Foto, Deutschniveau, Jahre Erfahrung und ihre
              bisherigen Einsätze über Primundus. Den Vertrag schließen Sie erst, wenn Sie eine Betreuungskraft ausgewählt haben.
              Primundus betreut seit über 20 Jahren Familien zu Hause, in über 60.000 Einsätzen<P n={5} />. Mehr über unsere
              Betreuungskräfte: <a href="/pflegekraft-aus-polen" className={LINK}>Pflegekraft aus Polen</a>.
            </Text>
            {/* Zeile 1 hervorgehoben (Entwurf: betont = Zeile 1) per Fettschrift statt grüner Spalte */}
            <Tabelle
              titel="Drei Wege, eine Betreuungskraft zu beschäftigen"
              kopf={['Modell', 'Arbeitgeber', 'Was das für Sie heißt']}
              zeilen={[
                [<strong key="m" className="font-bold text-pm-ink">Entsendung (so arbeitet Primundus)</strong>, 'Primundus', 'Ein Vertrag mit uns. Die Sozialabgaben zahlt Primundus in Polen, Ersatz bei Ausfall organisieren wir.'],
                ['Sie stellen selbst an', 'Sie als Familie', 'Anmeldung, Lohnabrechnung, Urlaub und Ersatz bei Krankheit liegen bei Ihnen.'],
                ['Selbstständige Betreuungskraft', 'niemand, sie arbeitet auf eigene Rechnung', 'Verträge und Nachweise prüfen Sie selbst, siehe Hinweis.'],
              ]}
            />
            <Text>
              <strong className="font-bold text-pm-ink">Hinweis:</strong> Es besteht die Gefahr der Scheinselbstständigkeit,
              wenn eine selbstständige Betreuungskraft bei Ihnen wohnt, nach Ihren Vorgaben arbeitet und nur Sie als Auftraggeber
              hat, mit folgenden Konsequenzen für die Familie: Sie gelten dann als Arbeitgeber und müssen
              Sozialversicherungsbeiträge nachzahlen; dazu können Bußgelder kommen.
            </Text>
          </Abschnitt>

          <Abschnitt id="ablauf" titel="So beginnt die Betreuung: Anreise in 3 Tagen möglich">
            <div>
              <Ablaufschritte />
              <MustervertragZeile className="mt-6" />
            </div>
            <Text>
              Am Anreisetag wird die Betreuungskraft in der Regel direkt zu Ihnen nach Hause gebracht<P n={7} />. Gut ist, wenn
              am ersten Tag jemand aus der Familie da ist und ihr Haus, Medikamentenplan und Einkaufswege zeigt. Danach erreichen
              Sie Marta Kapcio und ihr Team an 7 Tagen die Woche von 8 bis 20 Uhr<P n={7} />. Abgerechnet wird taggenau.
            </Text>
          </Abschnitt>

          <Abschnitt id="kosten" titel="Was 24-Stunden-Pflege kostet: ab 2.150 € im Monat">
            <Text>
              Bei Primundus kostet die Betreuung einer Person ab 2.150 € im Monat<P n={1} />. Darin sind Lohn, Steuern,
              Sozialabgaben und Gebühren enthalten. Eine Vermittlungsgebühr oder Anzahlung gibt es nicht. Dazu kommen An- und
              Abreise mit 125 € je Strecke, auch bei jedem Wechsel, und an neun Feiertagen im Jahr der doppelte
              Tagessatz<P n={2} />. Zimmer und Verpflegung stellen Sie.
            </Text>
            {/* Eine Beispielrechnung mit allen drei Posten (Preisregel); ohne `betont`, damit nichts grün wird */}
            <Tabelle
              titel="Beispiel: Pflegegrad 3, eine Person, Grundpreis"
              kopf={['Posten', 'im Monat']}
              zeilen={[
                ['Betreuung', '2.150 €'],
                [<span key="pg">Pflegegeld<Q n={1} /> <Q n={8} /></span>, '− 599 €'],
                [<span key="eb">Entlastungsbudget, 3.539 € im Jahr anteilig<Q n={3} />*</span>, '− 295 €'],
                [<span key="st">Steuerermäßigung, 20 %, bis 4.000 € im Jahr<Q n={7} /></span>, '− 333 €'],
                [<strong key="s1" className="font-extrabold text-pm-ink">Selbst zu tragen</strong>, <strong key="s2" className="font-extrabold text-pm-ink">ab ca. 923 €</strong>],
              ]}
              fuss={
                <>
                  * setzt voraus, dass Ihre Kasse den Einsatz als Verhinderungspflege anerkennt<Q n={2} /> · zzgl. An- und
                  Abreise · Kost und Logis stellen Sie · Werte aus unserem Kostenrechner
                </>
              }
            />
            <Text>
              Den Preis bewegen vor allem Ihre Wünsche und die Lage zu Hause. Dazu gehören Hilfe in der Nacht, gutes Deutsch,
              eine zweite Person im Haushalt und ein Führerschein. Den Betrag für Ihre Lage zeigt der Kostenrechner in 2
              Minuten<P n={7} />. Dabei gilt unsere Bestpreisgarantie (<a href={GARANTIE} className={LINK}>Mehr Infos</a>).
            </Text>
            <Text>
              Zum Vergleich: Im ersten Jahr im Pflegeheim zahlen Bewohnerinnen und Bewohner im Bundesdurchschnitt 3.364 € im
              Monat selbst (vdek, Stand 1. Juli 2026)<Q n={10} />. Den ganzen Rechenweg finden Sie unter{' '}
              <a href="/kosten" className={LINK}>Kosten der 24-Stunden-Pflege</a>, den Vergleich mit dem Heim im{' '}
              <a href="/24h-pflege-vs-pflegeheim-kosten" className={LINK}>Kostenvergleich mit dem Pflegeheim</a>.
            </Text>
            <RechnerKasten src="apex-24-stunden-pflege" />
          </Abschnitt>

          <Abschnitt id="checkliste" titel="Checkliste: Das klären Sie vor dem Start">
            <a
              href={CHECKLISTE_PDF}
              className="inline-flex min-h-[52px] items-center justify-center self-start rounded-full border-2 border-pm-ink/15 bg-white px-6 text-[16.5px] font-bold text-pm-ink transition-colors hover:border-pm-taupe focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pm-taupe"
            >
              Checkliste als PDF (1 Seite)
            </a>
            <Ankreuzliste />
            <Text>
              Was am ersten Tag und in den ersten Wochen dazukommt, steht in der ausführlichen{' '}
              <a href="/24h-pflege-checkliste" className={LINK}>Checkliste für den Start der 24-Stunden-Pflege</a>.
            </Text>
          </Abschnitt>

          <Abschnitt id="faq" titel="Häufige Fragen zur 24-Stunden-Pflege">
            <Fragen fragen={FRAGEN} />
          </Abschnitt>

          <Abschnitt id="quellen" titel="Quellen">
            <Quellenkasten einleitung={`Alle Links abgerufen am ${AKTUALISIERT.sichtbar}.`} quellen={QUELLEN} angaben={ANGABEN} />
          </Abschnitt>

          <Abschnitt id="themen" titel="Weitere Themen zur 24-Stunden-Pflege">
            <Gruppen
              gruppen={THEMEN.map((g) => ({
                title: g.title,
                punkte: g.links.map((l) => <a key={l.href} href={l.href} className={LINK}>{l.text}</a>),
              }))}
            />
          </Abschnitt>
        </RatgeberRumpf>
      </div>

      <KontaktBand ohneBewertungen />
    </>
  )
}
