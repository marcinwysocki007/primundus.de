// Klassen der Startseiten-Abschnitte unter dem Kopf — eine Quelle für Startseite.tsx, app/page.tsx und
// components/home/FAQSection.tsx (Client-Baustein, deshalb eine eigene Datei ohne Bausteine).
//
// Martin 09.11.2026: „die Seite anpassen und auch primundus.de – achte hier darauf, dass Überschriften linksbündig sind“.
// Vorbild ist der ruhige Look von Formular und Kundenportal: ein Grund (pm-grund), weiße Karten ohne Farbrahmen, alle
// Überschriften, Texte und Knöpfe an EINER linken Kante. Die Kante ist die des Kopfs (max-w-wide mit px-5, wie Logo und
// Fuß); Fließtext darf schmaler bleiben (max-w), steht aber nie mittig (kein mx-auto). Bis zum 09.11. sprang die Kante
// am Computer zwischen 32, 190 und 210 px, 5 von 11 H2 standen mittig, und es gab 5 H2-Stile.

/** Der Knopf der Abschnitte. Unter 640 px seitlich 20 statt 32 px: Mit px-8 brauchte er 344 px und brach bei 375 px
 *  Breite (335 px Spalte) zweizeilig um; mit px-5 sind es 320 px. */
export const KNOPF =
  'inline-flex items-center justify-center gap-2 min-h-[58px] px-5 sm:px-8 rounded-2xl bg-pm-coral hover:bg-pm-coral-deep text-white text-[18px] md:text-[19px] font-bold shadow-lift transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pm-taupe'
/** Die Zeile über der H2 — ein Stil für alle Abschnitte */
export const AUGENBRAUE = 'text-[13px] md:text-[14px] font-bold uppercase tracking-[0.14em] text-pm-taupe'
/** Die H2 — ein Stil für alle Abschnitte (wie SEKTION_H2 der Ortsseiten) */
export const H2 = 'mt-3 text-[30px] md:text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-pm-ink [text-wrap:balance]'
/** Der Satz unter der H2: links, schmaler als die Spalte */
export const EINLEITUNG = 'mt-5 max-w-[44rem] text-[18px] leading-[1.65] text-pm-body'
/** Ein Abschnitt unter dem Kopf: derselbe Grund für alle, Abstände wie auf der Rechner-Startseite (96/128 px zwischen
 *  zwei Abschnitten), weil kein Farbwechsel mehr die Abschnitte trennt */
export const ABSCHNITT = 'bg-pm-grund px-5 py-12 lg:py-16'
/** Die Spalte: dieselbe Breite und linke Kante wie der Kopf */
export const SPALTE = 'max-w-wide mx-auto'
/** Weiße Karte ohne Rahmen */
export const KARTE = 'rounded-[20px] bg-white p-6'
