const fs = require('fs')
const path = require('path')

// 12.10.2026: Alte Ortsadressen /24h-pflege/<ort>/ (Seitenstruktur bis Sommer 2026) liefern 404. Die Search Console
// führt 27 davon unter „Nicht gefunden (404)“, zuletzt gecrawlt 16.07.–11.09.2026 (z. B. /24h-pflege/dormagen/,
// /24h-pflege/sachsen-anhalt/). Zu jeder gibt es heute die Seite /24h-pflege-<ort>. Die Liste kommt aus app/, damit
// nur auf bestehende Seiten umgeleitet wird; neue Ortsseiten sind automatisch dabei.
const ORTSSEITEN = fs.readdirSync(path.join(__dirname, 'app'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name.startsWith('24h-pflege-') && fs.existsSync(path.join(__dirname, 'app', d.name, 'page.tsx')))
  .map((d) => d.name.slice('24h-pflege-'.length))

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: { unoptimized: true },
  // 26.09.2026: Render brach den Build ab — „Ran out of memory (used over 8GB) while building your code" (Deploy 8a9ddf4,
  // 12:16). Next startet für die statische Seitenerzeugung je CPU-Kern einen Worker; auf Renders Build-Maschine sind das
  // viele, jeder hält das ganze Bündel plus die Ortsdaten im Speicher — 364 Seiten × viele Worker sprengen 8 GB. Lokal
  // (12 Kerne, Node 18) lag die Spitze bei 3,2 GB. Vier Worker reichen; der Build dauert dafür ein paar Minuten länger.
  experimental: { cpus: 4 },
  // 14.09.2026: Landingpage fuer Vermittler als eigenstaendiges HTML (eigener Kopf und Fuss
  // fuer Partner, kein Kunden-Header). Quelle: public/pflegekraefte-fuer-vermittler/.
  async rewrites() {
    return [
      { source: '/pflegekraefte-fuer-vermittler', destination: '/pflegekraefte-fuer-vermittler/index.html' },
      { source: '/pflegekraefte-fuer-vermittler/agb', destination: '/pflegekraefte-fuer-vermittler/agb/index.html' },
    ]
  },
  async redirects() {
    return [
      // 14.09.2026: /partner-werden hiess die Seite nur einen Vormittag lang (Martin: „umbenennen,
      // auch die URL"). Alte Links (Tests, Uebergaben) landen auf der neuen Adresse, Query bleibt.
      // 21.09.2026: Fünf alte Adressen liefern 404, obwohl Google sie weiter in den
      // Ergebnissen zeigt — zusammen 249 Impressionen und SECHS echte Klicks, die auf
      // einer Fehlerseite landen. Gefunden beim Durchprüfen aller 205 Seiten mit
      // Impressionen gegen ihren Live-Status.
      //
      // Der wichtigste Fall ist der erste: /24-stunden-pflege/kosten-24-std-pflege rankt
      // für „24 stunden pflege kosten" (26), „kosten 24 stunden pflege" (13), „was kostet
      // eine 24 stunden pflege" (8) — also genau die Anfragen, die /kosten besitzen soll,
      // während /kosten selbst in 13 Monaten keine einzige Impression hatte. Die
      // Weiterleitung gibt dieses Signal dorthin, wo es hingehört.
      //
      // Risikolos, weil die Quellen 404 liefern: Es gibt nichts zu verlieren, nur etwas
      // einzusammeln. (Die Lehre vom 03.09. — nie die stärkere in die schwächere Seite
      // umleiten — greift hier nicht, weil die Quelle gar nicht existiert.)
      // Tote Kreis-/Bezirksseiten auf die Stadtseite (24.09.2026, Martin „go"): null Impressionen in 180 Tagen,
      // während die Kreis-Anfrage auf der Stadtseite landet (Memory landkreise-auf-stadtseiten; Charlottenburg
      // 96 Impressionen auf /24h-pflege-berlin). Seiten gelöscht, STAEDTE bereinigt, Nachbarorte-Links folgen.
      // 11.12.2026: /was-ist-24-stunden-pflege in die Neufassung von /24-stunden-pflege zusammengelegt (Martin: „Ja,
      // lass uns loslegen“). Die alte Seite hatte 0 Klicks, stand für „24 stunden pflege“ auf Platz ca. 90 neben der
      // Hauptseite (ca. 23) und zog den Durchschnitt; die Neufassung beantwortet „Was ist 24-Stunden-Pflege?“ oben.
      { source: '/was-ist-24-stunden-pflege', destination: '/24-stunden-pflege', permanent: true },
      { source: '/24h-pflege-alzey-worms', destination: '/24h-pflege-worms', permanent: true },
      { source: '/24h-pflege-charlottenburg', destination: '/24h-pflege-berlin', permanent: true },
      { source: '/24h-pflege-hochtaunuskreis', destination: '/24h-pflege-bad-homburg', permanent: true },
      { source: '/24h-pflege-rhein-pfalz-kreis', destination: '/24h-pflege-ludwigshafen', permanent: true },
      { source: '/24h-pflege-rheinisch-bergischer-kreis', destination: '/24h-pflege-bergisch-gladbach', permanent: true },
      // primundus-muenchen.de gehört seit 02.10.2026 wieder uns (war frei, Martin hat sie registriert). Die
      // IONOS-Weiterleitung schickt alles auf /24h-pflege-muenchen und hängt den alten Pfad an, z. B.
      // /24-stunden-pflege/erding/ → /24h-pflege-muenchen/24-stunden-pflege/erding (404). Laut Internet-Archiv hatte
      // die Domain 277 Seiten, meist Orte im Münchner Umland. Orte mit eigener Ortsseite gehen dorthin, die
      // Grundseiten auf ihr Gegenstück, alles Übrige auf München. „oberhausen“ bleibt bei München, weil
      // /24h-pflege-oberhausen Oberhausen in NRW meint.
      ...['augsburg', 'bad-aibling', 'ebersberg', 'erding', 'freising', 'gauting', 'germering', 'holzkirchen',
        'starnberg', 'unterschleissheim', 'vaterstetten', 'wolfratshausen'].map((ort) => (
        { source: `/24h-pflege-muenchen/24-stunden-pflege/${ort}`, destination: `/24h-pflege-${ort}`, permanent: true })),
      { source: '/24h-pflege-muenchen/kosten-24-stunden-pflege', destination: '/kosten', permanent: true },
      { source: '/24h-pflege-muenchen/leistungen-24-stunden-pflege', destination: '/leistungen', permanent: true },
      { source: '/24h-pflege-muenchen/24h-pflege-ablauf', destination: '/ablauf', permanent: true },
      { source: '/24h-pflege-muenchen/kontakt', destination: '/kontakt', permanent: true },
      { source: '/24h-pflege-muenchen/datenschutz', destination: '/datenschutz', permanent: true },
      { source: '/24h-pflege-muenchen/:pfad+', destination: '/24h-pflege-muenchen', permanent: true },
      ...ORTSSEITEN.map((ort) => ({ source: `/24h-pflege/${ort}`, destination: `/24h-pflege-${ort}`, permanent: true })),
      { source: '/24-stunden-pflege/kosten-24-std-pflege', destination: '/kosten', permanent: true },
      { source: '/24-stunden-pflege/24h-pflege-ablauf', destination: '/ablauf', permanent: true },
      { source: '/pflegekraft-polen-premium', destination: '/pflegekraft-aus-polen', permanent: true },
      { source: '/vermittler-kooperation', destination: '/pflegekraefte-fuer-vermittler', permanent: true },
      { source: '/faqs', destination: '/ratgeber', permanent: true },
      { source: '/partner-werden', destination: '/pflegekraefte-fuer-vermittler', permanent: true },
      // 10.10.2026 (Martin): Franchise-Seite abgeschaltet, Interessenten landen auf der Partnerseite.
      { source: '/franchisepartner', destination: '/pflegekraefte-fuer-vermittler', permanent: true },
      { source: '/franchisepartner/', destination: '/pflegekraefte-fuer-vermittler', permanent: true },
      // 10.10.2026 (Martin): Pflegehelden-Vergleichsseite abgeschaltet. Pflegehelden steht weiter
      // in der Tabelle auf /anbieter-vergleich, dorthin geht die Seite.
      { source: '/pflegehelden-alternative', destination: '/anbieter-vergleich', permanent: true },
      { source: '/pflegehelden-alternative/', destination: '/anbieter-vergleich', permanent: true },
      { source: '/partner-werden/agb', destination: '/pflegekraefte-fuer-vermittler/agb', permanent: true },
      // 20.09.2026 (Martins Freigabe „go fuer das Ersetzen der alten Versionen"): zwei Seiten, die dasselbe
      // Thema schwaecher abdecken, gehen in die neue Fassung. /alzheimer-betreuung-zuhause hatte 310
      // Impressionen auf Position 72,9 und keinen Klick, /demenz-pflege-zuhause 2.676 auf 29,1;
      // /pflegeheim-kostenvergleich (alter Rechner, 0 Impressionen) geht in die neue Bundesland-Seite.
      { source: '/alzheimer-betreuung-zuhause', destination: '/demenz-pflege-zuhause', permanent: true },
      { source: '/alzheimer-betreuung-zuhause/', destination: '/demenz-pflege-zuhause/', permanent: true },
      { source: '/pflegeheim-kostenvergleich', destination: '/pflegeheim-kosten-deutschland', permanent: true },
      { source: '/pflegeheim-kostenvergleich/', destination: '/pflegeheim-kosten-deutschland/', permanent: true },
      // 03.09.2026: Jahres-URL in die Evergreen-Seite (3 gegen 49 Impressionen,
      // kein eigener Inhalt; Jahreszahl gehoert in den Titel, nicht in den Slug)
      { source: '/pflegegrade-2025', destination: '/pflegegrade', permanent: true },
      { source: '/pflegegrade-2025/', destination: '/pflegegrade/', permanent: true },
      {
        source: '/pflegegeld-2025',
        destination: '/pflegegeld',
        permanent: true,
      },
      {
        source: '/pflegegeld-2025/',
        destination: '/pflegegeld/',
        permanent: true,
      },
      // 09.09.2026: Die ChatGPT-Anzeige (OpenAI Ads) zeigt auf die Startseite und
      // laesst sich bis zur Unternehmensverifizierung nicht umstellen. Besucher aus
      // ChatGPT gehen deshalb direkt in den Kostenrechner; die UTM-Parameter bleiben
      // erhalten (Next reicht die Query durch), Pixel und Analytik sehen die Herkunft.
      {
        source: '/',
        has: [{ type: 'query', key: 'utm_source', value: 'chatgpt' }],
        destination: 'https://kostenrechner.primundus.de/',
        permanent: false,
      },
      // 17.09.2026 (Martin): Wer Kosten berechnen will, landet direkt im Formular des Rechners,
      // mit Quelle. /eigenanteil-rechner leitete bisher nur im Browser um (Server antwortete 200).
      {
        source: '/kostenrechner',
        destination: 'https://kostenrechner.primundus.de/?start=1&src=apex-kostenrechner',
        permanent: false,
      },
      {
        source: '/kostenrechner/',
        destination: 'https://kostenrechner.primundus.de/?start=1&src=apex-kostenrechner',
        permanent: false,
      },
      {
        source: '/eigenanteil-rechner',
        destination: 'https://kostenrechner.primundus.de/?start=1&src=apex-eigenanteil-rechner',
        permanent: false,
      },
      {
        source: '/eigenanteil-rechner/',
        destination: 'https://kostenrechner.primundus.de/?start=1&src=apex-eigenanteil-rechner',
        permanent: false,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'geolocation=(), camera=(), microphone=()' },
        ],
      },
      // 23.10.2026: Archivliste der Programmdateien (scripts/chunk-archiv.mjs). Der nächste Build liest sie von der Live-Seite;
      // sie darf nirgends zwischengespeichert werden und gehört nicht in den Index.
      {
        source: '/_archiv/:pfad*',
        headers: [
          { key: 'Cache-Control', value: 'no-store, max-age=0' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
    ]
  },
};

module.exports = nextConfig;
