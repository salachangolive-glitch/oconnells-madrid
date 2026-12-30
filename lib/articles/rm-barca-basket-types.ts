/** Shared data shape for the Real Madrid–Barça basketball (3 Dec 2026) article family. */
export type RmBarcaBasketCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  sportsEventName: string;
  dir: string;
  sections: {
    game: { title: string; bullets: readonly string[]; note: string; arenaLabel: string };
    plan: { title: string; bullets: readonly string[] };
    noTicket: { title: string; paras: readonly string[] };
    after: { title: string; paras: readonly string[] };
  };
  getting: string;
  address: string;
  links: readonly { href: string; label: string }[];
  other: { href: string; label: string; lang: string };
  alt: string;
};

export type RmBarcaBasketData = {
  paths: { es: string; en: string };
  published: string;
  start: string;
  arenaUrl: string;
  pastEvent?: boolean;
  copy: { es: RmBarcaBasketCopy; en: RmBarcaBasketCopy };
};
