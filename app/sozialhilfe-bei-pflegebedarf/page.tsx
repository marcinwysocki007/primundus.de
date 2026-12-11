import type { Metadata } from 'next'
import { KontaktBand } from '@/components/ArticleCTA'
import {
  Abschnitt, Fragen, Kasten, Punkte, RatgeberKopf, RatgeberRumpf, Schritte, StandardUnterzeile, Tabelle, Text, Vorspann,
} from '@/components/vorlage/Ratgeber'
import { Weiterlesen } from '@/components/Weiterlesen'
import { ArticleProgressBar } from '@/components/ArticleProgressBar'
import { ArticleTOC } from '@/components/ArticleTOC'
import { aktualisiertAm } from '@/lib/lastmod'
import { PERSON_MARTA_ID } from '@/lib/schema'

const AKTUALISIERT = aktualisiertAm('sozialhilfe-bei-pflegebedarf', '11. Dezember 2026')
const RECHNER = 'https://kostenrechner.primundus.de/?start=1&src=apex-sozialhilfe'

const SECTIONS = [
  { id: 'was-ist', title: 'Was ist Sozialhilfe in der Pflege?' },
  { id: 'voraussetzungen', title: 'Voraussetzungen & Vermögen' },
  { id: 'unterhalt', title: 'Müssen Kinder zahlen?' },
  { id: 'antrag', title: 'Antrag stellen' },
  { id: 'faq', title: 'Häufige Fragen' },
]

export const metadata: Metadata = {
  title: 'Sozialhilfe bei Pflegebedarf: Hilfe zur Pflege beantragen',
  description: 'Sozialhilfe Pflege 2026: Was Hilfe zur Pflege (§61 SGB XII) ist, wer Anspruch hat, ob Kinder zahlen müssen und wie man den Antrag stellt.',
  alternates: { canonical: 'https://primundus.de/sozialhilfe-bei-pflegebedarf' },
  openGraph: {
    images: [{ url: '/images/og-default.jpg', width: 1200, height: 630 }],
    title: 'Sozialhilfe bei Pflegebedarf: Hilfe zur Pflege beantragen',
    description: 'Hilfe zur Pflege (§61 SGB XII): Wer Anspruch hat, ob Kinder zahlen müssen und wie man Antrag stellt.',
    url: 'https://primundus.de/sozialhilfe-bei-pflegebedarf',
    siteName: 'Primundus',
    locale: 'de_DE',
    type: 'article',
  },
}

const FRAGEN = [
  {
    q: 'Was ist Hilfe zur Pflege?',
    a: 'Hilfe zur Pflege ist die Sozialhilfe für pflegebedürftige Menschen (§ 61 SGB XII). Sie greift, wenn die Leistungen der Pflegekasse und das anrechenbare Einkommen und Vermögen nicht reichen. Ob und wie viel das Sozialamt zahlt, entscheidet es nach Prüfung im Einzelfall.',
  },
  {
    q: 'Müssen Kinder für die Pflege der Eltern zahlen?',
    a: 'Dem Sozialamt gegenüber nur, wenn ihr jährliches Gesamteinkommen über 100.000 € liegt (Angehörigen-Entlastungsgesetz, seit 2020). Darunter holt sich das Sozialamt kein Geld von den Kindern zurück.',
  },
  {
    q: 'Muss man das Haus verkaufen für die Pflege?',
    a: 'Nicht, wenn das Haus angemessen ist, die pflegebedürftige Person allein oder mit Angehörigen darin wohnt und nach ihrem Tod Angehörige darin wohnen sollen (§ 90 Abs. 2 Nr. 8 SGB XII). Ob das zutrifft, prüft das Amt im Einzelfall. Hat das Sozialamt geholfen, besteht die Gefahr einer Rückzahlung aus dem Erbe, auch bei Pflege zu Hause: Die Erben ersetzen aus dem Nachlass, auch aus dem Haus, was das Amt in den letzten zehn Jahren gezahlt hat (§ 102 SGB XII). Kleine Nachlässe bleiben frei, und für Angehörige, die mit der Person zusammengelebt und sie gepflegt haben, gilt ein höherer Freibetrag.',
  },
  {
    q: 'Gilt Hilfe zur Pflege auch für 24h-Pflege zuhause?',
    a: 'Ja, das Sozialamt kann auch eine Betreuung zu Hause mitfinanzieren und entscheidet im Einzelfall. Hilfe zu Hause hat Vorrang vor dem Heim. Auf ein Heim darf das Amt nur verweisen, wenn der Umzug zumutbar ist und die Pflege zu Hause unverhältnismäßig mehr kostet (§ 13 SGB XII). Zuerst zählen die Leistungen der Pflegekasse. Was Pflegekasse, Finanzamt und Sozialamt zahlen, steht im Ratgeber Kostenübernahme bei der 24-Stunden-Pflege.',
    link: { wort: 'Kostenübernahme bei der 24-Stunden-Pflege', href: '/24-stunden-pflege-kostenuebernahme' },
  },
]

const schemaMarkup = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Sozialhilfe bei Pflegebedarf: Hilfe zur Pflege beantragen und ob Kinder zahlen müssen',
    author: { '@id': PERSON_MARTA_ID },
    publisher: { '@type': 'Organization', name: 'Primundus', logo: 'https://primundus.de/images/primundus_logo_header.webp' },
    datePublished: '2026-04-25',
    dateModified: AKTUALISIERT.iso,
    mainEntityOfPage: 'https://primundus.de/sozialhilfe-bei-pflegebedarf',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: 'https://primundus.de/' },
      { '@type': 'ListItem', position: 2, name: 'Finanzierung', item: 'https://primundus.de/finanzierung' },
      { '@type': 'ListItem', position: 3, name: 'Sozialhilfe bei Pflegebedarf', item: 'https://primundus.de/sozialhilfe-bei-pflegebedarf' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAGEN.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  },
]

export default function SozialhilfeBeiPflegebedarf() {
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
            { label: "Finanzierung", href: "/finanzierung" },
            { label: "Sozialhilfe bei Pflegebedarf" },
          ]}
          augenbraue="Ratgeber Finanzierung"
          titel="Sozialhilfe bei Pflegebedarf: Hilfe zur Pflege beantragen und ob Kinder zahlen müssen"
          einleitung="Wenn Rente, Ersparnisse und Pflegekasse-Leistungen die Pflegekosten nicht decken, greift die Hilfe zur Pflege nach §61 SGB XII. Ob und wie viel das Sozialamt zahlt, entscheidet es nach Prüfung von Einkommen und Vermögen im Einzelfall. Und seit 2020 gilt: Von Kindern holt sich das Sozialamt erst dann Geld zurück, wenn ihr jährliches Gesamteinkommen 100.000 Euro übersteigt."
          aktualisiert={AKTUALISIERT.sichtbar}
          lesezeit="6 Min."
          knopf={{ href: RECHNER, text: 'Preis & Pflegekräfte ansehen' }}
          knopfOben
          unterzeile={<StandardUnterzeile />}
          einleitungTitel="Wann das Sozialamt mitzahlt"
        />

        <RatgeberRumpf abschnitte={SECTIONS}>
          <Vorspann>
            <Kasten titel="Wichtige Änderung seit 2020: Angehörigen-Entlastungsgesetz" ton="gruen">
              <Text>Seit dem Angehörigen-Entlastungsgesetz (Januar 2020) holt sich das Sozialamt Elternunterhalt für Pflegekosten von Kindern erst zurück, wenn ihr jährliches Gesamteinkommen über 100.000 € liegt. Das Amt geht davon aus, dass es darunter liegt; Auskunft von den Kindern verlangt es erst bei konkreten Anhaltspunkten für mehr.</Text>
            </Kasten>
          </Vorspann>

          <Abschnitt id="was-ist" titel="Was ist Hilfe zur Pflege (§61 SGB XII)?">
            <Text>
              Hilfe zur Pflege ist eine nachrangige Sozialhilfeleistung. Sie greift, wenn die Leistungen der Pflegekasse und das anrechenbare Einkommen und Vermögen nicht reichen. Die Reihenfolge:
            </Text>
            <Schritte
              schritte={[
                { title: 'Leistungen der Pflegekasse (Pflegegeld, Sachleistungen)' },
                { title: 'Rente und eigenes Einkommen (zu Hause ein angemessener Teil über der Einkommensgrenze, bei längerem Heimaufenthalt auch darunter)' },
                { title: 'Vermögen des Pflegebedürftigen (mit Freibetrag)' },
                { title: 'Dann: Hilfe zur Pflege durch das Sozialamt' },
                { title: 'Danach erst: Rückgriff auf Kinder mit über 100.000 € Jahreseinkommen (§ 94 SGB XII)' },
              ]}
            />
            <Text>
              Eine Betreuung zu Hause kann das Sozialamt ebenso mitfinanzieren wie einen Heimplatz. Ob und in welcher Höhe, entscheidet es im Einzelfall. Hilfe zu Hause hat Vorrang vor dem Heim; auf ein Heim darf das Amt nur verweisen, wenn der Umzug zumutbar ist und die Pflege zu Hause unverhältnismäßig mehr kostet (§ 13 SGB XII).
            </Text>
          </Abschnitt>

          <Abschnitt id="voraussetzungen" titel="Voraussetzungen & Vermögen">
            <Punkte
              punkte={[
                { title: 'Einkommen', desc: 'Bei Pflege zu Hause rechnet das Sozialamt das Einkommen der pflegebedürftigen Person und ihres Ehepartners gegen eine Einkommensgrenze (§ 85 SGB XII). Vom Teil darüber muss ein angemessener Anteil in die Pflege fließen (§ 87). Lebt die Person voraussichtlich länger im Heim, verlangt das Amt in angemessenem Umfang auch Einkommen unter der Grenze (§ 88 Abs. 1). Ihr bleibt dann ein Barbetrag für persönliche Bedürfnisse (§ 27b SGB XII).' },
                { title: 'Vermögen', desc: 'Vermögen über dem Schonbetrag wird eingesetzt. Schonvermögen: 10.000 € je Person, bei Ehepaaren 20.000 €.' },
                { title: 'Selbst bewohntes Haus', desc: <>Das Gesetz schützt ein angemessenes Haus oder eine Eigentumswohnung, wenn die pflegebedürftige Person allein oder mit Angehörigen darin wohnt und nach ihrem Tod Angehörige darin wohnen sollen (§ 90 Abs. 2 Nr. 8 SGB XII). Ob das zutrifft, prüft das Amt im Einzelfall. <strong>Hinweis:</strong> Es besteht die Gefahr einer Rückzahlung aus dem Erbe, wenn das Sozialamt geholfen hat, mit folgenden Konsequenzen für die Familie: Die Erben ersetzen dem Amt aus dem Nachlass, auch aus dem geschützten Haus, was es in den letzten zehn Jahren gezahlt hat. Kleine Nachlässe bleiben frei, und für Angehörige, die mit der pflegebedürftigen Person zusammengelebt und sie gepflegt haben, gilt ein höherer Freibetrag (§ 102 SGB XII).</> },
                { title: 'Pflegegrad', desc: 'Hilfe zur Pflege gibt es zu Hause wie im Heim ab Pflegegrad 2. Bei Pflegegrad 1 zahlt das Amt nur einzelne Leistungen wie Pflegehilfsmittel und den Entlastungsbetrag (§ 63 SGB XII).' },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="unterhalt" titel="Müssen Kinder für die Pflege der Eltern zahlen?">
            <Text>
              Grundsätzlich sind Kinder ihren Eltern gegenüber unterhaltspflichtig. Das Angehörigen-Entlastungsgesetz (seit Januar 2020) schränkt ein, wann sich das Sozialamt dieses Geld von ihnen zurückholt:
            </Text>
            <Tabelle
              titel=""
              kopf={['Situation', 'Pflicht der Kinder']}
              zeilen={[
                ['Jährliches Gesamteinkommen des Kindes bis 100.000 €', 'Kein Rückgriff des Sozialamts; es fragt in der Regel nicht bei den Kindern an'],
                ['Jährliches Gesamteinkommen des Kindes über 100.000 €', 'Rückgriff möglich; wie viel, richtet sich nach dem Unterhaltsrecht'],
                ['Vermögen des Kindes', 'Unter der Grenze ohne Bedeutung; darüber entscheidet das Unterhaltsrecht'],
                ['Geschwister', 'Jedes Kind wird separat beurteilt — keine Solidarhaftung'],
              ]}
              betont={1}
            />
          </Abschnitt>

          <Abschnitt id="antrag" titel="Antrag stellen — so geht es">
            <Schritte
              schritte={[
                { title: 'Zuständiges Sozialamt ermitteln', desc: 'Zuständig ist das Sozialamt der Stadt oder des Landkreises, in Bayern der Bezirk. Geht Ihr Antrag an ein anderes Sozialamt oder an Ihre Gemeinde, leitet diese Stelle ihn weiter. Dann zählt der Tag, an dem er bei dieser ersten Stelle ankam.' },
                { title: 'Antrag auf Hilfe zur Pflege stellen', desc: 'Ein formloser Brief reicht. Leistungen gibt es ab dem Tag, an dem das Amt von Ihrem Bedarf erfährt, nicht rückwirkend (§ 18 SGB XII). Schreiben Sie deshalb, bevor die Pflegekosten entstehen, und notieren Sie das Datum.' },
                { title: 'Einkommens- und Vermögensnachweise vorlegen', desc: 'Renten-, Konten- und Vermögensnachweise. Das Sozialamt prüft die Bedürftigkeit.' },
                { title: 'Pflegekasse-Bescheid vorlegen', desc: 'Pflegegrad und Leistungsbescheid miteinreichen.' },
                { title: 'Bescheid abwarten', desc: 'Das Sozialamt entscheidet im Einzelfall, ob und wie viel es zahlt. Gegen den Bescheid können Sie Widerspruch einlegen; die Frist steht im Bescheid.' },
              ]}
            />
          </Abschnitt>

          <Abschnitt id="faq" titel="Häufige Fragen">
            <Fragen fragen={FRAGEN} />
          </Abschnitt>


          <Weiterlesen aktuell="sozialhilfe-bei-pflegebedarf" variante="vorlage" />
        </RatgeberRumpf>

        <KontaktBand />
      </div>
    </>
  )
}
