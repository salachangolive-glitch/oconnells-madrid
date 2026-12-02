import type { MatchCopy } from "@/components/MatchNewsArticle";
import { ADDRESS, GBP_MAPS_CID_URL, HOURS, MAPS_URL, PHONE_DISPLAY } from "@/lib/venue";

/**
 * Getafe v Inter Club d'Escaldes, UEFA Conference League MD5:
 * Thu 10 Dec 2026, 18:45 CET, Coliseum (verified uefa.com MD5 list + getafecf.com, read 2026-12-02).
 * DG time 18:45 matches UEFA. Channel not named. O'Connell's-only copy.
 */
export type EscaldesLocale = "ca" | "es";

export const GETAFE_INTER_ESCALDES = {
  paths: {
    ca: "/ca/getafe-inter-escaldes-punt-trobada-sol",
    es: "/es/noticias/getafe-inter-escaldes-jueves-sol",
  },
  published: "2026-12-02T09:15:00+01:00",
  startDate: "2026-12-10T18:45:00+01:00",
  sport: "Football",
  sportsEventName: "Getafe v Inter Club d'Escaldes (UEFA Conference League)",
  homeTeam: "Getafe CF",
  awayTeam: "Inter Club d'Escaldes",
  venue: "Coliseum",
  venueLocality: "Getafe",
  mapsUrl: GBP_MAPS_CID_URL,
  phoneTel: "tel:+34915327956",
  phoneDisplay: PHONE_DISPLAY,
  sources: {
    uefa:
      "https://www.uefa.com/uefaconferenceleague/news/02a8-2174cb200f25-b94693ddff4e-1000--2026-27-conference-league-all-the-league-phase-fixtures/",
    getafe:
      "https://www.getafecf.com/en/news/getafe-cf-schedule-for-the-uefa-conference-league",
  },
  copy: {
    ca: {
      title:
        "Getafe–Inter Club d'Escaldes, dij 10 des 18:45: punt de trobada a Sol | O'Connell St",
      description:
        "Getafe–Inter Club d'Escaldes, UEFA Conference League, dijous 10 de desembre de 2026, 18:45 (hora de Madrid), Coliseum. Punt de trobada abans i després a O'Connell St, Espoz y Mina 7, a un pas de la Puerta del Sol. En directe a les nostres pantalles. Sense reserves.",
      eyebrow: "UEFA Conference League · dijous 10 de desembre de 2026 · 18:45",
      h1: "Getafe–Inter Club d'Escaldes: punt de trobada a Madrid abans del Coliseum",
      lead: "Inter Club d'Escaldes visita el Getafe al Coliseum el dijous 10 de desembre, jornada 5 de la UEFA Conference League. Si esteu al centre de Madrid, O'Connell St — pub irlandès a Espoz y Mina 7, al costat de la Puerta del Sol — fa de punt de trobada abans i després del partit, i el posem en directe a les nostres pantalles.",
      screeningName: "Getafe–Inter Club d'Escaldes en directe a les pantalles d'O'Connell St",
      sections: [
        {
          title: "El partit",
          list: [
            "Getafe CF – Inter Club d'Escaldes, UEFA Conference League, fase de lliga, jornada 5",
            "Dijous 10 de desembre de 2026, 18:45 (hora de Madrid)",
            "Coliseum, Getafe — al sud de Madrid, fora del centre",
          ],
          note: "Data i hora segons UEFA i el calendari del Getafe CF. Poden canviar: comproveu el mateix dia.",
        },
        {
          title: "Punt de trobada abans i després",
          paras: [
            "O'Connell St és independent de la resta de bars de la zona. Aquí podeu quedar abans d'anar al Coliseum i tornar després del partit sense reserva: accés per ordre d'arribada.",
            `Adreça: ${ADDRESS.full}. Obert dijous de ${HOURS.monThu.open} a ${HOURS.monThu.close}.`,
          ],
        },
        {
          title: "De la Puerta del Sol al Coliseum",
          paras: [
            "En transport públic, la majoria d'aficionats combinen metro i Cercanías o la línia 12 fins a la zona del Coliseum. Des de Sol, baixeu a Atocha o Príncipe Pío i agafeu Cercanías cap a Getafe, o feu servir la L12 fins a l'estació El Bercial si us encaixa el trajecte que publiqui el club visitant.",
            "El trajecte sol durar més d'una hora segons on comenceu; sortiu amb temps si teniu entrada.",
          ],
        },
        {
          title: "Sense entrada? En directe a Sol",
          paras: [
            "El dijous obrim a les 18:00, poc abans del xut inicial. Aficionats del Getafe, d'Escaldes o qualsevol altre equip: tots benvinguts a les nostres pantalles.",
            "No demanem reserves ni taules bloquejades: primer qui arriba. En una nit europea convé arribar aviat.",
          ],
        },
        {
          title: "Horari",
          list: [
            "Dill–dj: 18:00–03:00",
            "Div: 16:00–03:30",
            "Diss: 14:00–03:30",
            "Dium: 14:00–03:00",
          ],
        },
      ],
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/watch-football-madrid", label: "Futbol a Madrid" },
        { href: "/es/location", label: "Ubicació i horaris" },
      ],
      more: "Més d'O'Connell St",
      find: "On som",
      dir: "Com arribar (Google Maps)",
      other: {
        href: "/es/noticias/getafe-inter-escaldes-jueves-sol",
        label: "Llegir en castellà",
        lang: "es",
      },
      alt: "Servidor de cervesa al pub irlandès O'Connell St, al costat de la Puerta del Sol",
    } satisfies MatchCopy,
    es: {
      title:
        "Getafe–Inter Club d'Escaldes, jue 10 dic 18:45: punto de encuentro junto a Sol",
      description:
        "Getafe–Inter Club d'Escaldes, UEFA Conference League, jueves 10 de diciembre de 2026, 18:45 (hora de Madrid), Coliseum. Punto de encuentro antes y después en O'Connell St, Espoz y Mina 7, junto a Sol. En directo en nuestras pantallas. Sin reservas.",
      eyebrow: "UEFA Conference League · jueves 10 de diciembre de 2026 · 18:45",
      h1: "Getafe–Inter Club d'Escaldes: quedada en Madrid antes del Coliseum",
      lead: "El Getafe recibe al Inter Club d'Escaldes en el Coliseum el jueves 10 de diciembre, jornada 5 de Conference League. Si estás en el centro, O'Connell St — pub irlandés en Espoz y Mina 7, junto a la Puerta del Sol — es punto de encuentro antes y después, y lo emitimos en nuestras pantallas.",
      screeningName: "Getafe–Inter Club d'Escaldes en directo en las pantallas de O'Connell St",
      sections: [
        {
          title: "El partido",
          list: [
            "Getafe CF – Inter Club d'Escaldes, UEFA Conference League, fase de liga, jornada 5",
            "Jueves 10 de diciembre de 2026, 18:45 (hora de Madrid)",
            "Coliseum, Getafe",
          ],
          note: "Fecha y hora según UEFA y getafecf.com (leído 2 dic 2026). Compruébalo el mismo día.",
        },
        {
          title: "Punto de encuentro",
          paras: [
            `Dirección: ${ADDRESS.full}. Jueves ${HOURS.monThu.open}–${HOURS.monThu.close}. Sin reservas: por orden de llegada.`,
            "Antes y después del partido, aficionados del Getafe, de Escaldes o de paso por Madrid: bienvenidos.",
          ],
        },
        {
          title: "Sol al Coliseum",
          paras: [
            "En transporte público suele combinarse metro y Cercanías hacia Getafe, o la línea 12 hasta El Bercial según el trayecto del día. Cuenta más de una hora desde el centro.",
          ],
        },
        {
          title: "En las pantallas",
          paras: [
            "Abrimos a las 18:00 el jueves. El partido en directo en nuestras pantallas; no nombramos cadena.",
          ],
        },
      ],
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/ca/getafe-inter-escaldes-punt-trobada-sol", label: "Versió en català" },
        { href: "/es/location", label: "Ubicación" },
      ],
      more: "Más de O'Connell St",
      find: "Dónde estamos",
      dir: "Cómo llegar",
      other: {
        href: "/ca/getafe-inter-escaldes-punt-trobada-sol",
        label: "Llegeix en català",
        lang: "ca",
      },
      alt: "Grifos de cerveza en O'Connell St, junto a la Puerta del Sol",
    } satisfies MatchCopy,
  },
  meetingFold: {
    ca: {
      address: ADDRESS.full,
      mapsLabel: "Com arribar",
      fcfs: "Sense reserves: accés per ordre d'arribada.",
      solProximity: "Menys d'un minut caminant des de la Puerta del Sol.",
      mapsUrl: MAPS_URL,
    },
    es: {
      address: ADDRESS.full,
      mapsLabel: "Cómo llegar",
      fcfs: "Sin reservas: por orden de llegada.",
      solProximity: "A menos de un minuto de la Puerta del Sol.",
      mapsUrl: MAPS_URL,
    },
  },
} as const;