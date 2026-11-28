// Startseite nach dem Vorbild der Kostenrechner-Landingpage (Martin 17.09.2026: „primundus.de Startseite
// müssen wir so machen wie Kostenrechner-Seite, weil wir diesen optimiert haben. Bestpreisgarantie,
// Sternebewertungen, die Punkte etc."). Aufbau und Wortlaut wie kostenrechner.primundus.de, mit den
// Korrekturen der Website: Eigenanteil aus dem Rechner (ab ca. 923 € statt 1.500 €), Nächte „bei Bedarf
// auch nachts" statt „rund um die Uhr", Auszeichnung ohne „Vermittler", Sterne aus echten Bewertungen.
import Image from 'next/image'
import { RechnerBlock } from '@/components/vertrauen/Vertrauen'
import { WeihnachtsBand } from '@/components/layout/WeihnachtsBand'
import { ABLAUF_SCHRITTE, MustervertragZeile } from '@/components/vertrauen/Ablauf'
import { VORAUSSETZUNGEN } from '@/components/vertrauen/Voraussetzungen'
import { ABSCHNITT, AUGENBRAUE, EINLEITUNG, H2, KARTE, KNOPF, SPALTE } from './stil'

export const RECHNER_START = 'https://kostenrechner.primundus.de/?start=1&src=apex-startseite'
const GARANTIE = 'https://kostenrechner.primundus.de/bestpreisgarantie?src=apex-garantie'

// Abschnitte unter dem Kopf seit 09.11.2026 im ruhigen Look von Formular und Kundenportal: ein Grund, weiße Karten ohne
// Farbrahmen, alles linksbündig an der Kante des Kopfs. Klassen in ./stil.ts (auch für app/page.tsx und die FAQ).

function Haken({ farbe = 'text-pm-coral' }: { farbe?: string }) {
  return (
    <svg className={`w-5 h-5 mt-[3px] flex-none ${farbe}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function Kreuz() {
  return (
    // Grau wie im Rechner (ComparisonSection): Koralle nur für Knöpfe (ruhiger Look, 09.11.2026)
    <svg className="w-5 h-5 mt-[3px] flex-none text-pm-mute" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden="true">
      <path d="M7 7l10 10M17 7L7 17" />
    </svg>
  )
}

function RechnerKnopf({ className = '' }: { className?: string }) {
  return (
    <a href={RECHNER_START} referrerPolicy="no-referrer-when-downgrade" className={`${KNOPF} ${className}`}>
      Preis &amp; Pflegekräfte ansehen <span aria-hidden="true">→</span>
    </a>
  )
}

// ── 1. Kopf ──────────────────────────────────────────────────────────────────────────────
// Wie im Rechner seit 17.09. (#728): drei Punkte + Bestpreisgarantie (im Baustein RechnerBlock), „Anreise in 3 Tagen
// möglich" steht in der Unterzeile

export function StartKopf() {
  return (
    <section className="bg-pm-paper">
      <div className="max-w-seite mx-auto lg:px-5 lg:pt-12 lg:pb-14 lg:grid lg:grid-cols-[46fr_54fr] lg:gap-12 xl:gap-16 lg:items-center">
        {/* Bild: am Handy zuerst, am Computer rechts (wie im Rechner). Am Handy wieder das volle Foto wie am 21.09. (Martin
            27.09.: „natürlich zurück und nicht noch eine weitere Variante“). Der 12:5-Streifen vom 25.09. schnitt beiden Frauen
            die Köpfe ab, um den Knopf über die Cookie-Leiste zu heben; seitdem kam von 9 Website-Besuchern im Rechner kein Lead,
            vorher 12 aus 21. Der Knopf steht damit wieder knapp unter dem ersten Bildschirm (iPhone 13 ca. 665 px). */}
        <div className="relative lg:order-2">
          {/* Weihnachtsband am Handy auf der Fotokante statt unter der Kopfzeile (Martin 24.10.2026), bis 26.12. */}
          <WeihnachtsBand lage="foto" />
          <Image
            src="/images/PM-Header-Shooting_hero-v3.webp"
            alt="Betreuungskraft und Seniorin zu Hause im Wohnzimmer"
            width={1100}
            height={941}
            priority
            sizes="(min-width: 1024px) 660px, 100vw"
            className="w-full h-auto max-lg:max-h-[440px] object-cover lg:rounded-[24px]"
          />
          <div className="absolute left-4 bottom-4 md:left-5 md:bottom-5 flex items-end gap-3">
            <a href="/testsieger-24-stunden-pflege" aria-label="6× Testsieger DIE WELT — zur Auszeichnung">
              <Image src="/images/siegel-welt-2021-352.webp" alt="Siegel DIE WELT Service-Champions 2021" width={352} height={528} className="h-[92px] md:h-[118px] w-auto rounded-[5px] shadow-[0_4px_14px_rgba(0,0,0,0.25)]" />
            </a>
            <a href={GARANTIE} aria-label="Bestpreisgarantie — mehr Infos" className="bg-white/95 rounded-full px-2.5 py-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.18)]">
              <Image src="/images/bestpreisgarantie-siegel.webp" alt="Primundus Bestpreisgarantie – 6× Preis-Leistungssieger" width={900} height={256} className="h-[34px] md:h-[40px] w-auto" />
            </a>
          </div>
        </div>

        <div className="px-5 pt-7 pb-10 lg:p-0 lg:order-1">
          {/* Augenbraue gehört zur H1: „24-Stunden-Pflege" bleibt Teil der Hauptüberschrift */}
          <h1>
            {/* Wie im Kostenrechner (Martin 24.09.: „warum … in der falschen Farbe und nicht wie im Kostenrechner?“):
                helle Koralle, 14 px halbfett, am Computer 18 px — dieselben Werte wie app/page.tsx im Rechner */}
            <span className="block text-[14px] lg:text-[18px] font-semibold uppercase tracking-[0.07em] lg:tracking-[0.06em] text-pm-coral">24-Stunden-Pflege vom Testsieger</span>
            <span className="sr-only">: </span>
            {/* Wortlaut wie im Kostenrechner (Martin 03.11.2026: „pack auch die neue Überschrift bei primundus.de rein“), Text darunter
                und Knopf bleiben. Zweizeilig halten: „Passende Pflegekräfte“ ist 10,44 × Schriftgröße breit. Bei 36 px brach die Zeile
                unter 430 px Breite in drei Zeilen und schob den Knopf 38 px tiefer, am Computer bei 56 px ebenso (+105 px). Am Handy
                folgt die Schrift deshalb der Textspalte (Breite − 40 px), höchstens 36 px; am Computer 39/48 px wie im Rechner. */}
            <span className="mt-2.5 lg:mt-3 block text-[length:min(36px,calc((100vw-40px)*0.0935))] md:text-[50px] lg:text-[39px] xl:text-[48px] font-extrabold leading-[1.04] tracking-[-0.035em] text-pm-ink [text-wrap:balance]">Passende Pflegekräfte sofort finden.</span>
          </h1>
          {/* Die Unterzeile bleibt ÜBER dem Knopf (Martin 24.09.: „der Knopf soll doch nicht über den Untertext“) */}
          <p className="mt-5 text-[18px] md:text-[20px] leading-[1.55] text-pm-body max-w-[36rem]">
            Sehen Sie in 2 Minuten, <strong className="text-pm-ink">was es kostet</strong> und <strong className="text-pm-ink">welche Pflegekräfte verfügbar sind</strong>&nbsp;– <span className="whitespace-nowrap">Anreise in 3 Tagen möglich.</span>
          </p>
          {/* Knopf, Plakette, Punkte und Sterne: derselbe Baustein wie auf allen Seiten, Maße wie im Rechner-Kopf */}
          <div className="mt-7">
            <RechnerBlock src="apex-startseite" />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── 2. Bekannt aus: seit 25.09. in components/vertrauen/BekanntAus.tsx (auch im Ratgeber-Kopf) ──
export { BekanntAus } from '@/components/vertrauen/BekanntAus'

// ── 3. Bestpreisgarantie und Testsieger: siehe VertrauensKarten in components/vertrauen/Vertrauen.tsx ─────────────

// ── 4. So funktioniert's ────────────────────────────────────────────────────────────────────
// Wortlaut aus components/vertrauen/Ablauf.tsx, dieselbe Quelle wie die Ortsseiten — seit 09.11.2026 wörtlich der Ablauf
// des Rechners (Martin: „Ablauf … bekommen denselben Wortlaut wie im Rechner“, „auch primundus.de“). Wie dort eine weiße
// Karte mit den drei Schritten, ohne Plaketten; der Satz zum Mustervertrag als Zeile darunter, der Knopf links.
const SCHRITTE = ABLAUF_SCHRITTE

export function SoFunktionierts() {
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        <p className={AUGENBRAUE}>So funktioniert&apos;s</p>
        <h2 className={H2}>In 2 Minuten zu Ihrem persönlichen Angebot</h2>
        <ol className={`mt-8 grid gap-6 md:grid-cols-3 md:gap-8 ${KARTE}`}>
          {SCHRITTE.map((s, i) => (
            <li key={s.titel} className="flex md:block gap-4">
              <span className="flex-none w-10 h-10 rounded-full bg-pm-cocoa text-white flex items-center justify-center text-[18px] font-bold">{i + 1}</span>
              <div className="pt-1.5 md:pt-0 md:mt-4">
                <p className="text-[18px] font-bold leading-[1.35] tracking-[-0.01em] text-pm-ink">{s.titel}</p>
                {s.text ? <p className="mt-1.5 text-[16.5px] leading-[1.6] text-pm-body">{s.text}</p> : null}
              </div>
            </li>
          ))}
        </ol>
        <MustervertragZeile className="mt-4" />
        <div className="mt-8">
          <RechnerKnopf className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}

// ── 5. Was ist 24-Stunden-Pflege? ───────────────────────────────────────────────────────────
const KONZEPT = [
  { titel: 'Leben zu Hause', text: 'Ihr Angehöriger bleibt in seiner vertrauten Umgebung, mit seinen Möbeln, Erinnerungen und Gewohnheiten.' },
  { titel: 'Persönliche Betreuung', text: 'Eine Bezugsperson, die sich nur um Ihren Angehörigen kümmert – keine wechselnden Schichten. Die Betreuungskräfte wechseln sich in der Regel alle 6 bis 8 Wochen ab, und Sie wählen jedes Mal selbst aus.' },
  { titel: 'Flexible Gestaltung', text: 'Der Tagesablauf richtet sich nach den Bedürfnissen und Wünschen Ihres Angehörigen.' },
  { titel: 'Entlastung für Familien', text: 'Sie können sich als Angehöriger zurücklehnen und wieder Zeit für sich selbst haben.' },
]

export function WasIst() {
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        <p className={AUGENBRAUE}>Das Betreuungskonzept</p>
        {/* Das Wort zusammenhalten (Text unverändert): ab 360 px ganz „24-Stunden-Pflege?“ in einer Zeile, darunter ist es breiter
            als die Spalte (290 px bei 280 px) und darf nur nach „24-Stunden-“ umbrechen, nie nach „24-“ */}
        <h2 className={H2}>Was ist <span className="min-[360px]:whitespace-nowrap"><span className="whitespace-nowrap">24-Stunden</span>-Pflege?</span></h2>
        {/* 15.10.2026: Fließtext-Link auf die Themenseite, nur das vorhandene Wort verlinkt (Text unverändert) */}
        <p className={EINLEITUNG}>
          Bei der <a href="/24-stunden-pflege" className="font-semibold text-pm-ink underline decoration-pm-taupe/40 underline-offset-4 hover:decoration-pm-taupe-ink transition-colors">24-Stunden-Betreuung</a> zieht eine Betreuungskraft bei Ihrem pflegebedürftigen Angehörigen ein und unterstützt ihn im Alltag – im vertrauten Zuhause und bei Bedarf auch nachts.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KONZEPT.map((k) => (
            <li key={k.titel} className={KARTE}>
              <p className="text-[18px] font-bold text-pm-ink">{k.titel}</p>
              <p className="mt-2 text-[16.5px] leading-[1.6] text-pm-body">{k.text}</p>
            </li>
          ))}
        </ul>
        <p className={`mt-4 ${KARTE} text-[16.5px] leading-[1.6] text-pm-ink`}>
          <strong>Wichtig zu wissen:</strong> Die Betreuungskraft lebt im Haushalt und hat geregelte Arbeitszeiten mit Pausen und Ruhezeiten. Sie unterstützt bei alltäglichen Aufgaben, ersetzt aber keine medizinische Pflege durch Fachkräfte.
        </p>
      </div>
    </section>
  )
}

// ── 6. Voraussetzungen ──────────────────────────────────────────────────────────────────────
// Wortlaut seit 24.09. aus components/vertrauen/Voraussetzungen.tsx — dieselbe Quelle wie die Ortsseiten. Seit 09.11.2026
// drei Karten (Mobilität fällt weg, Martin), nebeneinander ab lg. „Sie sind unsicher?“ ist eine weiße Karte; der Knopf
// steht darunter in der vollen Spalte, weil er in der Karte am Handy (Spalte minus Innenabstand) zweizeilig umbrach.

export function Voraussetzungen() {
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        <p className={AUGENBRAUE}>Voraussetzungen</p>
        {/* Wie bei „Was ist 24-Stunden-Pflege?“: das Wort nicht trennen (Text unverändert) */}
        <h2 className={H2}>Ist <span className="min-[360px]:whitespace-nowrap"><span className="whitespace-nowrap">24-Stunden</span>-Pflege</span> für Sie geeignet?</h2>
        <p className={EINLEITUNG}>
          Die meisten Familien erfüllen die Voraussetzungen problemlos. Prüfen Sie selbst, ob die 24-Stunden-Betreuung für Ihre Situation passt:
        </p>
        <ul className="mt-8 grid gap-4 lg:grid-cols-3">
          {VORAUSSETZUNGEN.map((v) => (
            <li key={v.titel} className={`flex gap-3 ${KARTE}`}>
              <Haken farbe="text-pm-green" />
              <div>
                <p className="text-[18px] font-bold text-pm-ink">{v.titel}</p>
                <p className="mt-1.5 text-[16.5px] leading-[1.6] text-pm-body">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={`mt-4 ${KARTE}`}>
          <p className="text-[22px] font-bold text-pm-ink">Sie sind unsicher?</p>
          <p className="mt-2 text-[17px] leading-[1.6] text-pm-body max-w-[36rem]">Wir beraten Sie kostenlos und unverbindlich, ob die 24-Stunden-Betreuung für Ihre Situation die richtige Lösung ist.</p>
        </div>
        <div className="mt-6">
          <RechnerKnopf className="w-full sm:w-auto" />
        </div>
        <p className="mt-4 text-[16px] text-pm-body">
          Lieber sprechen? <a href="tel:+4989200000830" className="font-semibold text-pm-ink underline decoration-pm-taupe/40 underline-offset-4">089 200 000 830</a>
        </p>
      </div>
    </section>
  )
}

// ── 7. Kostenvergleich ──────────────────────────────────────────────────────────────────────
export function HeimVergleich() {
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        <p className={AUGENBRAUE}>Kostenvergleich</p>
        <h2 className={H2}>24h-Pflege vs. Pflegeheim</h2>
        <p className={EINLEITUNG}>
          Die 24-Stunden-Betreuung zu Hause ist nicht nur persönlicher, sondern meist auch deutlich günstiger als ein Pflegeheimplatz.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className={KARTE}>
            <p className="text-[22px] font-bold text-pm-ink">Pflegeheim</p>
            <ul className="mt-5 grid gap-2.5">
              {['Umzug in eine fremde Umgebung', 'Doppelzimmer möglich', 'Abläufe nach Dienstplan', 'Pflegepersonal für viele Bewohner'].map((p) => (
                <li key={p} className="flex gap-3 text-[16.5px] text-pm-body"><Kreuz /><span>{p}</span></li>
              ))}
            </ul>
            <div className="mt-6 border-t border-pm-line pt-5">
              <p className="text-[15px] text-pm-body">Eigenanteil im Schnitt pro Monat</p>
              {/* Grau wie im Rechner (ComparisonSection: #8B8B8B), Koralle nur für Knöpfe; 40 px fett erfüllt mit 3,4:1 die Grenze für großen Text */}
              <p className="mt-1 text-[40px] font-extrabold tracking-[-0.02em] text-pm-mute">3.364 €</p>
            </div>
          </div>
          <div className={`relative ${KARTE}`}>
            {/* Pille an der linken Innenkante wie Bestpreis und Testsieger (eine Kante), nicht mehr rechts */}
            <span className="absolute -top-3.5 left-6 rounded-full bg-pm-green px-4 py-1 text-[12.5px] font-bold uppercase tracking-[0.08em] text-white">Empfohlen</span>
            <p className="text-[22px] font-bold text-pm-ink">24h-Pflege zu Hause</p>
            <ul className="mt-5 grid gap-2.5">
              {['Im gewohnten Zuhause bleiben', '1:1-Betreuung, bei Bedarf auch nachts', 'Familie bleibt in der Nähe', 'Individuelle Tagesgestaltung'].map((p) => (
                <li key={p} className="flex gap-3 text-[16.5px] text-pm-ink"><Haken farbe="text-pm-green" /><span>{p}</span></li>
              ))}
            </ul>
            <div className="mt-6 border-t border-pm-line pt-5">
              <p className="text-[15px] text-pm-body">Selbst zu tragen bei Pflegegrad 3</p>
              <p className="mt-1 text-[40px] font-extrabold tracking-[-0.02em] text-pm-green-deep">ab ca. 923 €</p>
              <p className="text-[15px] font-semibold text-pm-green-deep">Beim Grundpreis rund 2.440 € weniger im Monat</p>
            </div>
          </div>
        </div>
        {/* text-pm-body/80 statt pm-mute: Grau #8B8B8B hat auf pm-grund nur 3,0:1, so ca. 6,6:1 */}
        <p className="mt-6 text-[14.5px] leading-[1.6] text-pm-body/80 max-w-[44rem]">
          Pflegeheim: bundesweiter Durchschnitt, vdek, Stand 1. Juli 2026. 24-Stunden-Pflege: eine Person, nach Pflegegeld, Entlastungsbudget und Steuerermäßigung, Werte aus unserem Kostenrechner; zzgl. An- und Abreise.
        </p>
        <div className="mt-8">
          <RechnerKnopf className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  )
}

// ── 8. Rundum versorgt ──────────────────────────────────────────────────────────────────────
const AUFGABEN = ['Körperpflege & Hygiene', 'Mahlzeiten zubereiten', 'Arztbegleitung & Termine', 'Haushalt & Einkäufe', 'Gesellschaft & Gespräche', 'Medikamentenerinnerung']
const WARUM = [
  { titel: 'Testsieger DIE WELT · 6× in Folge', text: 'Mehrfach ausgezeichnet' },
  { titel: 'Täglich kündbar', text: 'Keine Mindestlaufzeit' },
  { titel: 'Taggenau abgerechnet', text: 'Sie zahlen nur die Tage mit Betreuung' },
  { titel: 'Zahlbar erst ab Einsatzbeginn', text: 'Keine Vorauszahlung' },
]

export function RundumVersorgt() {
  return (
    <section className={ABSCHNITT}>
      <div className={SPALTE}>
        {/* Ohne Zeile darüber (kein freigegebener Wortlaut dafür), deshalb ohne den Abstand nach oben */}
        <h2 className={`${H2} !mt-0`}>Rundum versorgt – zu Hause, im gewohnten Alltag</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <Image src="/images/primundus_haeusliche_betreuung.webp" alt="Häusliche Betreuung bei Primundus" width={1536} height={1024} sizes="(min-width: 1024px) 560px, 100vw" className="w-full h-auto rounded-[20px] object-cover" />
          <div>
            <p className="text-[18px] leading-[1.65] text-pm-body">Ihre Betreuungskraft ist täglich für Ihren Angehörigen da – nicht nur für die Pflege, sondern für den ganzen Alltag:</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {AUFGABEN.map((a) => (
                <li key={a} className="flex gap-3 text-[17px] text-pm-ink"><Haken farbe="text-pm-green" /><span>{a}</span></li>
              ))}
            </ul>
            <div className={`mt-8 ${KARTE}`}>
              <p className="text-[20px] font-bold text-pm-taupe-ink">Warum Primundus</p>
              <ul className="mt-5 grid grid-cols-2 gap-5">
                {WARUM.map((w) => (
                  <li key={w.titel}>
                    <p className="text-[16px] font-bold leading-[1.35] text-pm-ink">{w.titel}</p>
                    <p className="mt-1 text-[14.5px] text-pm-body/80">{w.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 text-[16px] text-pm-body">Sie gehen kein Risiko ein. Kein Vertrag auf Mindestlaufzeit, keine versteckten Kosten.</p>
            <div className="mt-5">
              <RechnerKnopf className="w-full sm:w-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
