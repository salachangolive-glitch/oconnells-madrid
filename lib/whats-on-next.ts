/** Shared "What's on next" copy for high-traffic past news (SEO weekly 1 Dec 2026).
 *  Times only from lib/fixtures (Radar-verified). No dedicated Barça–Atlético
 *  2 Dec page exists — that row links to What's On. No new RM–Bayern pages.
 */
export type WhatsOnNextCopy = {
  title: string;
  paras: string[];
  links: { href: string; label: string }[];
};

export const WHATS_ON_NEXT: Record<"en" | "es", WhatsOnNextCopy> = {
  en: {
    title: "What's on next",
    paras: [
      "Next on the agenda near Sol: Barcelona v Atlético de Madrid on Wednesday 2 December at 21:30, Champions League nights on 8 and 9 December (Barcelona v Manchester City, Tuesday 21:00; Arsenal v Real Madrid, Wednesday 21:00), and Real Madrid v Bayern in the EuroLeague on Tuesday 15 December at 20:45.",
    ],
    links: [
      { href: "/whats-on", label: "What's On" },
      { href: "/champions-league", label: "Champions League nights, 8 and 9 December" },
      { href: "/news/movistar-arena-bayern-fans-bar", label: "Real Madrid v Bayern, Tuesday 15 December" },
    ],
  },
  es: {
    title: "Próximos partidos",
    paras: [
      "En la agenda junto a Sol: Barcelona–Atlético de Madrid el miércoles 2 de diciembre a las 21:30, noches de Champions el 8 y el 9 de diciembre (Barcelona–Manchester City, martes 21:00; Arsenal–Real Madrid, miércoles 21:00), y Real Madrid–Bayern de Euroliga el martes 15 de diciembre a las 20:45.",
    ],
    links: [
      { href: "/es/whats-on", label: "Agenda" },
      { href: "/es/champions-league", label: "Noches de Champions, 8 y 9 de diciembre" },
      { href: "/news/movistar-arena-bayern-fans-bar", label: "Real Madrid–Bayern, martes 15 de diciembre" },
    ],
  },
};
