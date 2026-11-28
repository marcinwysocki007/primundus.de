#!/usr/bin/env node
// check-fakten.mjs — Stolperdraht gegen veraltete/falsche Beträge und Widersprüche im QUELLCODE.
// Verifizierte Soll-Werte (Stand 21.08.2026, Quellen: §37/§36/§45b/§42a SGB XI, BMG):
//   Pflegegeld 347/599/800/990 · Sachleistungen 796/1.497/1.859/2.299 · Entlastungsbetrag 131 · Budget 3.539
// --warn-only: meldet Funde, bricht aber nicht ab (Übergangsmodus bis Batch B6 die Altwerte entfernt).
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const WARN_ONLY = process.argv.includes('--warn-only')

// Muster: [Beschreibung, Regex, erlaubte Dateien (Regex) — z. B. dieser Check selbst]
const STALE = [
  // Pflegegeld seit 01.01.2025, § 37 Abs. 1 SGB XI: 347 / 599 / 800 / 990 €. Alle vier alten Werte
  // gesperrt (Martin 21.09.: „die Pflegegeld-Beträge müssen natürlich aktuell sein und überall
  // gleich"); geprüft am 21.09.2026: 1.026 Angaben im Bestand, null Abweichungen.
  ['Pflegegeld PG2 alt (332 €, 2024)', /332\s*€/g],
  ['Pflegegeld PG3 alt (573 €, 2024)', /573\s*€/g],
  ['Pflegegeld PG4 alt (765 €, 2024)', /765\s*€/g],
  ['Pflegegeld PG5 alt (947 €, 2024)', /947\s*€/g],
  ['Verhinderungspflege alt (1.612 €)', /1\.612\s*€/g],
  ['Verhinderungspflege alt (1.774 € Kurzzeit)', /1\.774\s*€/g],
  ['Verhinderungspflege alt (3.224 €)', /3\.224\s*€/g],
  ['Falsche Preisspanne (2.500–4.500)', /2\.500\s*(?:und|bis|–|-)\s*4\.500/g],
  ['Entlastungsbetrag alt (125 €)', /125\s*€\s*(?:monatlich|pro Monat|\/\s*Monat)/g],
  // Preis aus dem Kostenrechner: ab 2.150 € (Martin 17.09.2026), keine Spanne. Werkzeuge mit eigener Rechnung
  // (Pflegeheim-Kostenvergleich, Zuschuss-Rechner) folgen mit ihrer Seitenart.
  ['Alte Preisspanne (2.200–3.500)', /2\.200\s*(?:€\s*)?(?:und|bis|–|-)\s*3\.500/g],
  ['Alter Einstiegspreis (ab 2.200 €/Monat)', /\b[Aa]b\s+(?:ca\.\s+)?2\.200\s*(?:€\s*\/\s*Mo|Euro|€\s+gegenüber)/g],
  // Bayerisches Landespflegegeld seit Pflegegeldjahr 2026: 500 € (LfP Bayern).
  // Zeilenumbrüche sind erlaubt, weil der alte Wert am 20.09. auf 51 Ortsseiten stand, wo das Wort in der
  // Kasten-Überschrift und die Zahl im Text darunter steht — mit [^.\n(] rutschte das durch. „(" beendet die
  // Suche weiterhin, damit der historische Hinweis „(bis 2025: 1.000 €)" erlaubt bleibt.
  ['Landespflegegeld Bayern alt (1.000 €)', /Landespflegegeld[^.(]{0,120}1\.000\s*(?:€|Euro)/g],
  ['Eigenanteil mit Entlastungsbetrag gerechnet', /(?:Pflegegeld|Pflegegeld\s+und),?\s+Entlastungsbetrag\s+und\s+(?:Entlastungsbudget|Verhinderungspflege)/g],
  // Herkunft der eigenen Betreuungskräfte (Martin 19.09.2026): derzeit nur Polen — nicht „nur" schreiben,
  // aber auch keine anderen Länder als unsere Kräfte ausgeben. Am 20.09. stand die Aufzählung noch auf
  // 207 Ortsseiten. Die Ratgeber /pflegekraft-aus-rumaenien und /pflegekraft-aus-bulgarien bleiben erlaubt:
  // Diese Regel trifft nur die Aufzählung, mit der wir eigene Kräfte beschreiben. Seit 13.10.2026 auch im Code
  // ausgenommen: Die neutrale Rumänien-Seite beschreibt den Markt („Entsandte Kräfte, auch aus Rumänien, kosten
  // laut Verbraucherzentrale …“), nicht unsere Kräfte.
  ['Herkunft aufgezählt (nur Polen)', /(?:einige|überwiegend|teils|auch)\s+aus\s+(?:Rumänien|Bulgarien)/g,
    { ohneDateien: [path.join('app', 'pflegekraft-aus-rumaenien', 'page.tsx'), path.join('app', 'pflegekraft-aus-bulgarien', 'page.tsx')] }],
  // Betreuungsrecht seit 01.01.2023 neu nummeriert (Reform des Vormundschafts- und Betreuungsrechts). Am 02.10.2026
  // nannte das Dokument des Vollmacht-Generators noch „§ 1906 BGB“ (heute § 1831). Gesperrt sind die aufgehobenen
  // Fassungen: § 1896 (heute § 1814), § 1901a (§ 1827), § 1904 (§ 1829), § 1906 (§ 1831), § 1906a (§ 1832).
  ['Betreuungsrecht alt (§ 1896/1901a/1904/1906/1906a BGB)', /§\s*(?:1896|1901\s*a|1904|1906\s*a?)\b[^.\n]{0,20}BGB/g],
  // Pflegegeld im Krankenhaus: seit 01.01.2026 acht Wochen (§ 34 Abs. 2 SGB XI), vorher vier. Am 02.10.2026 stand die
  // alte Regel noch dreimal auf /24-stunden-pflege-krankenhausaufenthalt. Erlaubt bleibt der Rückblick „waren es vier Wochen“.
  ['Pflegegeld im Krankenhaus alt (vier Wochen)', /(?:bis zu|ersten)\s+vier\s+Wochen\s+(?:weiter|einer\s+vollstationären)/g],
  // Hamburger Telefonnummer (Martin 02.10.2026): 040 468 95 8181 wie im Google-Profil. Die Ortsseite zeigte 040 468 951 181,
  // eine Ziffer anders; dieselbe falsche Nummer steht in alten Verzeichniseinträgen.
  ['Hamburger Nummer falsch (040 468951181)', /468\s?95\s?1\s?181|4940468951181/g],
  // Zensus-Haushaltstyp HHTYP_SENIOR_HH__1 heißt „Haushalte mit ausschließlich Seniorinnen/Senioren",
  // Senior = 65. Lebensjahr vollendet (Methodikblatt der Regionaltabelle Haushalte). Das Ehepaar mit 70 und
  // 72 ist so ein Haushalt — „nachts ist niemand da" behauptet deshalb mehr, als die Zahl hergibt, und zwar
  // zugunsten des eigenen Angebots. Stand am 21.09. auf 152 Ortsseiten (Codemod 24).
  // 02.10.2026: Die erste Hälfte fing nur diesen einen Wortlaut. Auf 30 Seiten stand dieselbe Deutung anders —
  // „Wenn dort nachts etwas passiert, ist niemand da, der es mitbekommt“, „dort ist niemand im Haus, der nachts
  // einspringen könnte“, „ist also niemand da“ (Codemod 39). Die zweite Hälfte sucht deshalb ab dem Senioren-Anteil
  // („ab 65“ / „schon 65“) bis in den nächsten Satz nach „ist/lebt/wohnt … niemand da/im Haus“. Der Satz zu den
  // Einpersonenhaushalten („Alleinlebend heißt im Pflegefall: Es ist niemand da …“) bleibt erlaubt: Wer allein lebt, ist allein.
  ['Senioren-Haushalt als „niemand da" gedeutet', /(?:ist|lebt|wohnt)\s+(?:nachts\s+)?niemand\s+(?:mehr\s+)?da[^.]{0,60}einspringen|(?:ab|schon)\s+65\b[^.]{0,120}(?:\.\s*[^.]{0,80})?\b(?:ist|lebt|wohnt)\s+(?:(?:also|dort|nachts)\s+)*niemand\s+(?:mehr\s+)?(?:da|im\s+Haus)\b/g],
  // Preisregel (Martin 25.09.2026, schon am 17.09. so gemeint und am 20.09. beim Ausbau von /kosten gebrochen):
  // Genannt wird der Grundpreis ab 2.150 € und eine Beispielrechnung; die Aufschläge des Rechners (Nächte, Deutsch,
  // Ehepaar, weitere Personen, Mobilität, Führerschein, Frau, Pflegegrad 5) werden benannt, aber nicht beziffert.
  // Deshalb sind Aufschlagsbeträge, der Ehepaar-Preis und die Pflegegrad-5-/Rollstuhl-Preise im Text gesperrt.
  // Die zwei Schätzrechner rechnen weiter mit ihren Werten (ALLOW_FILES).
  ['Preisregel: Aufschlag beziffert (+50/100/200/250/300/450 €)', /\+\s?(?:50|100|200|250|300|450)\s*€/g],
  ['Preisregel: Aufschlag beziffert („… € mehr")', /\b(?:50|100|200|250|300|450)\s*€\s*(?:im\s+Monat\s+)?mehr\b/g],
  ['Preisregel: Nacht-Aufschlag beziffert', /(?:pro\s+Nacht|Nachteins[aä]tze?)[^.]{0,40}\b(?:50|100|300)\s*€/g],
  ['Preisregel: Nacht-Aufschlag als Spanne (50 bis 300 €)', /N[aä]cht[^.]{0,60}\+?50\s*(?:bis|–|-)\s*\+?300\s*€/g],
  ['Preisregel: Ehepaar-Preis (2.600 €)', /2\.600\s*€/g],
  ['Preisregel: Pflegegrad-5-/Rollstuhl-Preis (2.200 / 2.250 / 2.300 €)', /2\.(?:200|250|300)\s*€/g],
  // Vertragspartner (Martin 12.09. und 30.09.2026, Mustervertrag): Die Familie schließt den Vertrag mit der PRIMUNDUS
  // Sp. z o.o., bei der die Betreuungskräfte angestellt sind. Am 01.10. nannten fünf Ratgeber Primundus noch eine
  // „deutsche Agentur“, sprachen vom „Agenturvertrag“ oder schrieben „Primundus prüft und vermittelt“, während /ueber-uns
  // „Angestellt, nicht vermittelt“ sagt. Kommentarzeilen zählen nicht (dort steht der alte Wortlaut als Beleg).
  ['Primundus als deutsche Agentur/Vermittler (Vertragspartner ist die PRIMUNDUS Sp. z o.o.)',
    /[Dd]eutsche[nmr]?\s+(?:Vermittlungs)?[Aa]gentur|Agenturvertrag|Primundus\s+(?:prüft\s+und\s+)?vermittelt/g, { ohneKommentare: true }],
  // Ersatz „schnellstmöglich (in der Regel innerhalb von 3 Tagen)“ (Mustervertrag § 1 Nr. 4; Martin 01.10.: „ist auch richtig“).
  // Am 01.10. versprachen zehn Seiten „sofort“ oder „unverzüglich“ Ersatz,
  // „sofortige Ablösung“, einen „unmittelbaren Wechsel“ oder Ersatz „ohne Vorlaufzeit“, während /ueber-uns „in der Regel
  // innerhalb von 3 Tagen“ sagt.
  ['Ersatz „sofort“/„unverzüglich“ (Mustervertrag § 1 Nr. 4: in der Regel innerhalb von 3 Tagen)',
    /(?:sofort(?:ig(?:e[rnms]?)?)?|unverzüglich|unmittelbar(?:e[rnms]?)?)\s+(?:eine\s+)?(?:Ersatz|Ablösung|Wechsel)|Ersatz(?:kraft)?\s+sofort|sofortige[nmrs]?\s+Ersatzorganisation|ohne\s+Vorlaufzeit/gi,
    { ohneKommentare: true }],
  // Verhinderungspflege-Frist: Sachfehler auf /verhinderungspflege, behoben in 038df3df (01.10.2026, Quellen und Wortlaut
  // dort und in der Fakten-Memory pflege-leistungsfakten-2026). Die 30.-Juni-Regel gilt nur für den Entlastungsbetrag (§ 45b).
  ['Verhinderungspflege: Belege „vor dem 31. Dezember“ (Antrag bis Ende des Folgejahres, § 39 Abs. 1)',
    /Belege\s+(?:bis\s+)?(?:vor\s+dem|zum|spätestens\s+(?:am|zum)|bis\s+zum)\s+(?:31\.\s*Dezember|31\.\s*12\.|Jahresende)/gi, { ohneKommentare: true }],
  ['Verhinderungspflege „keine eigenständige“ (Leistung besteht weiter, § 42a)',
    /keine\s+eigenst[aä]ndige\s+Verhinderungspflege/gi, { ohneKommentare: true }],
  // Sachfehler, die Martin am 13.10.2026 finden musste („warum muss ich jedes mal solche fehler finden“). Behoben in
  // b6a8c8e5 und dd07e3f2 (Wortlaut von OpenAI, Beleg seo-reports/analysen/sachfehler_openai_2026-10-13.md). Die Regeln
  // sorgen dafür, dass derselbe Satz nicht über eine andere Seite oder einen neuen Entwurf zurückkommt.
  // BAG 24.06.2021, 5 AZR 505/20: Bereitschaftsdienst einer entsandten Betreuungskraft im Haushalt ist Arbeitszeit.
  ['Bereitschaft als „keine Arbeitszeit“ (BAG 24.06.2021, 5 AZR 505/20)',
    /Bereitschaft(?:sdienst|szeit(?:en)?)?\s+(?:ist|sind|gilt|gelten|zählt|zählen)\s+(?:als\s+)?(?:keine|nicht\s+als)\s+Arbeitszeit/gi,
    { ohneKommentare: true }],
  // Die A1-Bescheinigung stellt der Sozialversicherungsträger des Entsendestaats aus; der Arbeitgeber beantragt sie nur.
  ['A1 „vom Arbeitgeber ausgestellt“ (stellt der Sozialversicherungsträger im Entsendestaat aus)',
    /vom\s+Arbeitgeber(?:\s+im\s+(?:Heimatland|Herkunftsland|Entsendestaat))?\s+ausgestellt/gi, { ohneKommentare: true }],
  // Kost und Logis ersetzen den Mindestlohn grundsätzlich nicht.
  ['Sachbezüge auf den Mindestlohn angerechnet', /Sachbez(?:ü|ue)ge[^.]{0,60}(?:angerechnet|anrechenbar)/gi,
    { ohneKommentare: true }],
  // Regel 12.09.2026: Mindestlohn-Beträge stehen nicht auf Kundenseiten (am 13.10. stand dort noch der Wert von 2025).
  ['Mindestlohn mit Betrag (Regel 12.09.: keine Beträge auf Kundenseiten)',
    /Mindestlohn[^.;"'<]{0,40}\d{1,2},\d{2}\s*(?:€|Euro)/g, { ohneKommentare: true }],
  // Sachfehler vom 25.10.2026 (Wortlaut von OpenAI geprüft; § 37 Abs. 3 und § 15 Abs. 2 SGB XI, gesetze-im-internet.de,
  // gelesen am 25.10.2026). Beratungsbesuch: Pflicht ist ab Pflegegrad 2 einmal im Halbjahr; Pflegegrad 4 und 5 DÜRFEN
  // ihn zusätzlich bis zu einmal im Quartal abrufen. Auf /checkliste-pflegeuebernahme und /eigenanteil-24h-pflege-senken
  // stand „vierteljährlich bei PG 4–5“ als Pflicht. Erlaubt bleibt „vierteljährlich möglich/abrufen/auf Wunsch“.
  ['Beratungsbesuch vierteljährlich als Pflicht bei PG 4/5 (§ 37 Abs. 3: Pflicht halbjährlich, vierteljährlich möglich)',
    /vierteljährlich\s+(?:bei|für|ab)\s+(?:PG|Pflegegrad(?:en?)?)\s*4|(?:PG|Pflegegrad(?:en?)?)\s*4\s*(?:–|-|bis|und)\s*5\s*:\s*vierteljährlich|vierteljährlich\s*(?:—|–|-)?\s*(?:Pflicht|verpflichtend|vorgeschrieben)|halbjährlich\s+bei\s+(?:PG|Pflegegrad(?:en?)?)\s*2\s*(?:–|-|bis|und)\s*3|(?:PG|Pflegegrad(?:en?)?)\s*2\s*(?:–|-|bis|und)\s*3\s*:\s*halbjährlich/gi,
    { ohneKommentare: true }],
  // § 15 Abs. 2 SGB XI: Modul 6 (Alltagsleben und soziale Kontakte) zählt mit 15 %. Auf /pflegegrad-begutachtung-vorbereiten
  // stand „Alltagsleben (keine eigene Gewichtung)“.
  ['Alltagsleben „keine eigene Gewichtung“ (§ 15 Abs. 2: Modul 6 zählt 15 %)', /keine\s+eigene\s+Gewichtung/gi,
    { ohneKommentare: true }],
  // Zweite Runde 25.10.2026 (Wortlaut von OpenAI geprüft, seo-reports/analysen/sachfehler-2026-10-25/antwort2.md).
  // § 15 Abs. 2 SGB XI: Selbstversorgung 40 %, nicht 36 % (stand auf /pflegegrad-beantragen und /pflegegrad-bei-demenz).
  ['Selbstversorgung mit 36 % gewichtet (§ 15 Abs. 2: 40 %)', /Selbstversorgung[^.]{0,60}\b36\s*(?:%|Prozent)|\b36\s*(?:%|Prozent)[^.]{0,30}Selbstversorgung/gi,
    { ohneKommentare: true }],
  // § 15 Abs. 2 und 3: Kognition und Verhalten zählen ZUSAMMEN 15 %, gewertet wird der höhere Modulwert. Gesperrt ist jeder
  // der beiden Bereiche einzeln mit „(15 %)“ oder „(15 % Gewicht)“ und „je 15 %“. Erlaubt bleibt „Kognition und Verhalten (15 %)“.
  ['Kognition/Verhalten einzeln mit 15 % (§ 15 Abs. 2/3: zusammen 15 %, der höhere Wert zählt)',
    /(?<!und\s)(?:Kognition|kognitive\s+Fähigkeiten|Verhaltensweisen|Verhalten)(?:\s*&\s*[A-Za-zÄÖÜäöü]+)?\s*\(15\s*%\)|(?:Verhalten|Kognition|kognitiv)[^.]{0,140}\(15\s*%\s*Gewicht\)|\b(?:je|jeweils)\s+15\s*%/gi,
    { ohneKommentare: true }],
  // Behandlungspflege (§ 37 Abs. 2 SGB V) zahlt die Krankenkasse auf ärztliche Verordnung; sie ist keine Pflegesachleistung
  // (§ 36 SGB XI) und mindert das Pflegegeld nicht. Am 25.10. stand das Gegenteil auf /pflegekraft-aus-polen,
  // /24h-pflege-vs-ambulante-pflege, /pflegedienst-oder-24h-kraft und /kombinationsleistung-pflege.
  ['Behandlungspflege über Sachleistungen/Kombinationsleistung (§ 37 Abs. 2 SGB V: Krankenkasse, Pflegegeld bleibt)',
    /Behandlungspflege[^.]{0,60}(?:sinkt|mindert)\s+(?:das\s+)?Pflegegeld(?!\s+nicht)|Sinnvoll,?\s+wenn\s+z\.\s?B\.\s+(?:medizinische\s+)?Behandlungspflege|\(z\.\s?B\.\s+medizinische\s+Behandlungspflege\)|Behandlungspflege[\s\S]{0,80}?Kassenzuschüsse[^.]{0,40}parallel|Ambulanter\s+Dienst\s+\(Behandlungspflege\)|Pflegedienst\s+für\s+Behandlungspflege[\s\S]{0,120}?Sachleistungen\s+für\s+den\s+Dienst|Medikamentengabe\s+und\s+Grundpflege/gi,
    { ohneKommentare: true }],
  // Dritte Runde 27.10.2026 (Qualitätsprüfung der Linkziele, Wortlaut von OpenAI geprüft:
  // seo-reports/analysen/sachfehler-2026-10-25/antwort3.md). Belege je Regel in der Beschreibung.
  ['Entlastungsbetrag auch im Heim (§ 45b Abs. 1: nur in häuslicher Pflege)',
    /unabhängig\s+davon,?\s+ob\s+sie\s+zu\s+Hause\s+oder\s+in\s+einer\s+(?:Pflege)?[Ee]inrichtung/gi, { ohneKommentare: true }],
  ['Entlastungsbetrag „einzige Kassenleistung“ bei Pflegegrad 1 (§ 28a SGB XI zählt weitere auf)',
    /einzige\s+Kassenleistung/gi, { ohneKommentare: true }],
  ['Entlastungsbetrag „nur für anerkannte Alltagshilfen“ (§ 45b Abs. 1: auch Tages-/Nachtpflege, Kurzzeitpflege, Pflegedienst)',
    /nur\s+für\s+anerkannte\s+Alltagshilfen/gi, { ohneKommentare: true }],
  ['Wohnumfeld: „jede Maßnahme separat“ (§ 40 Abs. 4: alles in einer Pflegesituation Nötige ist eine Maßnahme)',
    /jede\s+Maßnahme\s+(?:kann\s+)?separat|separat\s+bis\s+(?:zu\s+)?4\.180/gi, { ohneKommentare: true }],
  ['Punktebeispiel Pflegegrad falsch gefolgert (Anlage 2 zu § 15 SGB XI)',
    /springt\s+die\s+Selbstversorgung\s+auf\s+30|oder\s+wird\s+das\s+Trinken\s+unselbständig|oder\s+werden\s+Essen\s+und\s+Toilette\s+überwiegend\s+unselbständig|Oberkörpers\s+dazu,\s+ist\s+die\s+Grenze\s+erreicht|beginnende\s+Vergesslichkeit\s+reichen\s+oft/gi,
    { ohneKommentare: true }],
  ['„Pflegestatistik 2024“ gibt es nicht (neuester Stand: Dezember 2023, Destatis 18.12.2024)',
    /Pflegestatistik\s+2024|Ende\s+2024\s+waren\s+rund\s+6\s+Millionen/g, { ohneKommentare: true }],
  ['24-Stunden-Pflege als „meistgenutzte/beliebteste Alternative“ (Pflegestatistik: Angehörige und Pflegedienste weit häufiger)',
    /(?:meistgenutzte|beliebteste)\s+Alternative/gi, { ohneKommentare: true }],
  ['„frühere Verhinderungspflege und Kurzzeitpflege“ (§ 42a Abs. 1: beide bleiben eigene Leistungen)',
    /frühere\s+Verhinderungspflege\s+und\s+Kurzzeitpflege/gi, { ohneKommentare: true }],
  ['„In jedem Bundesland gibt es Pflegestützpunkte“ (Sachsen hat keine, § 7c entscheidet das Land)',
    /In\s+jedem\s+Bundesland\s+gibt\s+es\s+(?:kostenlose\s+)?Pflegestützpunkte/gi, { ohneKommentare: true }],
  ['Verhinderungspflege „kein Antrag nötig“ (§ 39 Abs. 1: Erstattung nur auf Antrag mit Belegen)',
    /Kein\s+Antrag\s+nötig\s*[—–-]\s*einfach/gi, { ohneKommentare: true }],
  ['Elternunterhalt: „fragt das Amt nicht einmal nach“ (§ 94 Abs. 1a Satz 4/5 SGB XII)',
    /fragt\s+das\s+Amt\s+nicht\s+einmal\s+nach/gi, { ohneKommentare: true }],
  // § 94 Abs. 1a SGB XII: Maßstab ist das „jährliche Gesamteinkommen im Sinne des § 16 SGB IV“, nicht das Bruttoeinkommen.
  // Am 27.10.2026 auf sechs Seiten korrigiert (/pflegeheim-kosten-deutschland, /24-stunden-pflege-kostenuebernahme, /kosten,
  // /pflegekraft-aus-polen, /sozialhilfe-bei-pflegebedarf).
  ['Elternunterhalt mit „brutto“ (§ 94 Abs. 1a SGB XII: jährliches Gesamteinkommen nach § 16 SGB IV)',
    /(?:Brutto(?:jahres)?einkommen|Jahresbruttoeinkommen|brutto)[^.;]{0,60}100\.000|100\.000\s*(?:€|Euro)?\s*(?:brutto|Brutto(?:jahres)?einkommen)/g,
    { ohneKommentare: true }],
  ['Kassenanteil als widersprüchliche Spanne (nachgerechnet: PG 3 = 599 + 295 = 894 €)',
    /oft\s+(?:700\s+bis\s+1\.200|600\s+bis\s+1\.100)\s+Euro/g, { ohneKommentare: true }],
  ['„rund um die Uhr“ versprochen (Martin 14.09.2026: „wohnt mit im Haus, bei Bedarf auch nachts vor Ort“)',
    /Sie\s+ist\s+rund\s+um\s+die\s+Uhr\s*\n?\s*erreichbar|Kraft,\s+die\s+rund\s+um\s+die\s+Uhr\s+im\s+Haus\s+ist|persönliche\s+Betreuung\s+rund\s+um\s+die\s+Uhr|Begleitung\s+—\s+rund\s+um\s+die\s+Uhr/gi,
    { ohneKommentare: true }],
  // Sofortpaket Sachfehler 28.11.2026 (Inhaltsprüfung nach dem Core-Update,
  // seo-reports/analysen/core-update-2026-11/2-inhaltspruefung.md, S1–S3, S6, S7).
  // KfW 455-B: „Diesen Zuschuss können Sie nicht mehr beantragen“ (kfw.de/455-B, gelesen 28.11.2026; Meldung vom 31.07.2026:
  // Mittel für 2026 vollständig belegt). Die Seite /eigenanteil-24h-pflege-senken nannte „bis zu 4.000 € Zuschuss“.
  ['KfW 455-B mit Zuschussbetrag (Anträge seit 31.07.2026 gestoppt, nie „bis zu 4.000 €“)',
    /455[\s-]?B[^.\n]{0,60}\d\.\d{3}\s*(?:€|Euro)|KfW[^.\n]{0,60}4\.000\s*(?:€|Euro)\s+Zuschuss/g, { ohneKommentare: true }],
  // Preisregel: Beim Pflegegrad 5 steht kein Eigenanteil (582 € = 2.200 € PG-5-Preis minus Zuschüsse). Wortlaut wie auf /kosten:
  // „… die Betreuung kostet etwas mehr als der Grundpreis; Ihren Eigenanteil zeigt der Rechner.“
  ['Preisregel: Eigenanteil bei Pflegegrad 5 beziffert (582 €; den Betrag zeigt der Rechner)',
    /(?:Pflegegrad|PG)\s*5\s*:?\s*(?:bleiben\s+|sind\s+es\s+)?ab\s+(?:ca\.\s+)?\d{3}\s*(?:€|Euro)|\b582\s*(?:€|Euro)/g, { ohneKommentare: true }],
  // § 45b SGB XI ist der Entlastungsbetrag (131 €); das Entlastungsbudget (3.539 €) ist der Gemeinsame Jahresbetrag nach § 42a.
  // Stand auf allen Ortsseiten (OrtLanding, OrtKosten): „Entlastungsbudget … nach § 39 und § 45b SGB XI“.
  ['Entlastungsbudget mit § 45b belegt (Gemeinsamer Jahresbetrag = § 42a SGB XI)',
    /Entlastungsbudget[^.;\n]{0,80}?§\s*45\s*b\b|§\s*39\s+und\s+§\s*45\s*b\b/g, { ohneKommentare: true }],
  // Die Betreuung setzt keinen Pflegegrad voraus; Pflegegeld und Entlastungsbudget gibt es ab Pflegegrad 2 (/kosten, /ratgeber).
  ['24-Stunden-Pflege „geeignet ab Pflegegrad 2“ (auch ohne Pflegegrad möglich, Zuschüsse ab Pflegegrad 2)',
    /geeignet\s+ab\s+(?:Pflegegrad|PG)\s*2/gi, { ohneKommentare: true }],
  // Behandlungspflege ist häusliche Krankenpflege (§ 37 SGB V) auf ärztliche Verordnung und bleibt beim Pflegedienst.
  ['Behandlungspflege „nur mit nachgewiesener Qualifikation“ durch die Betreuungskraft (bleibt beim Pflegedienst, § 37 SGB V)',
    /nur\s+mit\s+nachgewiesener\s+Qualifikation/gi, { ohneKommentare: true }],
  // Startseite: „Eine Bezugsperson … keine wechselnden Schichten.“ ohne den Wechsel alle 6 bis 8 Wochen (/nachteile-24h-pflege).
  ['„keine wechselnden Schichten“ ohne den Wechsel alle 6 bis 8 Wochen',
    /keine\s+wechselnden\s+Schichten\.['"`]/g, { ohneKommentare: true }],
  // S8 (28.11.2026): 13 Bundesland-Seiten versprachen zweimal „keine wechselnden Gesichter“; die Betreuungskraft wechselt
  // in der Regel alle 6 bis 8 Wochen. Wortlaut jetzt wie S7.
  ['„keine wechselnden Gesichter“ (Wechsel in der Regel alle 6 bis 8 Wochen)',
    /keine\s+wechselnden\s+Gesichter/gi, { ohneKommentare: true }],
]

// Zeilen, die nur Kommentar sind (// …, * … in Blockkommentaren, {/* … in JSX)
const KOMMENTARZEILE = /^\s*(?:\/\/|\/?\*|\{\/\*)/

const SCAN_DIRS = ['app', 'components', 'lib']
const SCAN_FILES = ['public/llms.txt']
const SELF = path.join('scripts', 'check-fakten.mjs')

// Erlaubte Vorkommen: historische Vorher/Nachher-Darstellung der Pflegereform
// (dort sind die Altwerte 1.612/1.774/3.224 € bewusst und korrekt als "bis Juni 2025" benannt).
const ALLOW_FILES = new Set([
  path.join('app', 'pflegereform-2025', 'page.tsx'),
  // Schätzrechner: rechnen für Pflegegrad 5 mit 2.200 € und zeigen es im Ergebnis (Preisregel 25.09., Entscheidung 4)
  path.join('components', 'werkzeuge', 'HeimRechner.tsx'),
  path.join('components', 'werkzeuge', 'PflegegradRechner.tsx'),
])

const findings = []
function scanFile(file) {
  const rel = path.relative(ROOT, file)
  if (rel === SELF || ALLOW_FILES.has(rel)) return
  const text = fs.readFileSync(file, 'utf8')
  const zeilen = text.split('\n')
  for (const [desc, re, optionen] of STALE) {
    if (optionen?.ohneDateien?.includes(rel)) continue
    re.lastIndex = 0
    let m
    while ((m = re.exec(text))) {
      const line = text.slice(0, m.index).split('\n').length
      if (optionen?.ohneKommentare && KOMMENTARZEILE.test(zeilen[line - 1])) continue
      findings.push(`${rel}:${line}  ${desc}`)
    }
  }
}
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.(tsx?|mjs|txt|md)$/.test(e.name)) scanFile(p)
  }
}
for (const d of SCAN_DIRS) walk(path.join(ROOT, d))
for (const f of SCAN_FILES) { const p = path.join(ROOT, f); if (fs.existsSync(p)) scanFile(p) }

if (findings.length) {
  const level = WARN_ONLY ? 'WARNUNG (bekannt, Fix = B6)' : 'FEHLER'
  console.log(`check-fakten ${level}: ${findings.length} Funde veralteter Werte:`)
  findings.forEach((f) => console.log('  ' + f))
  if (!WARN_ONLY) process.exit(1)
} else {
  console.log('check-fakten ✓ — keine veralteten Beträge im Quellcode')
}
