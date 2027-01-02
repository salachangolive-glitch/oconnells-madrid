import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Organic P0 18 Dec 2026 — Fri 19 – Mon 21 December fixtures only;
 * excludes early Saturday kicks (Villa–Leeds 13:30, Coventry–Chelsea 15:00);
 * Monday nothing before 18:00 per venue agenda.
 */
export const ORGANIC_WEEKEND_MATCHES_18_21: MatchArticleData = {
  paths: {
    en: "/news/weekend-matches-18-21-december-sol",
    es: "/es/noticias/partidos-finde-18-21-diciembre-sol",
  },
  published: "2026-12-18T08:00:00+01:00",
  startDate: "2026-12-21T21:00:00+01:00",
  sport: "Event",
  sportsEventName: "Weekend football near Sol 18–21 December 2026",
  homeTeam: "Weekend",
  awayTeam: "Football",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "Weekend matches 18–21 December near Sol: LaLiga and Premier League",
      description:
        "Friday 19 to Monday 21 December 2026: confirmed LaLiga and Premier League kick-offs at O'Connell St near Puerta del Sol — doors from 16:00 Fri–Sun; Monday from 18:00. Times from our agenda.",
      eyebrow: "18–21 December 2026 · Sol · live screening times",
      h1: "Weekend matches near Puerta del Sol (18–21 December)",
      lead:
        "From Friday 18 December through Monday night, our What's On list shows which LaLiga and Premier League games we carry on screen at Espoz y Mina 7. We open from 16:00 on Saturday and Sunday when football is on; Monday 21 December we open from 18:00 — nothing earlier is on the agenda. Early Saturday Premier League slots we do not list stay off this page too.",
      screeningName: "Weekend football near Sol 18–21 December 2026",
      sections: [
        {
          title: "Friday 18 December",
          paras: [
            "Friday we open from 16:00 — see What's On for the confirmed row that evening. Saturday is when the big LaLiga and Premier stack starts.",
          ],
        },
        {
          title: "Saturday 19 December (doors 16:00)",
          list: [
            "16:00 Premier League — Bournemouth v Coventry, Leeds v Fulham, Manchester City v Hull (three games)",
            "16:15 LaLiga — Valencia v Espanyol",
            "18:30 LaLiga — Osasuna v Villarreal · 18:30 Premier League — Liverpool v Tottenham",
            "21:00 LaLiga — Barcelona v Real Sociedad",
          ],
        },
        {
          title: "Sunday 20 December (doors 16:00)",
          list: [
            "16:15 LaLiga — Celta v Atlético Madrid",
            "17:30 Premier League — Arsenal v Manchester United",
            "18:30 LaLiga — Getafe v Levante · Alavés v Elche",
            "21:00 LaLiga — Deportivo v Real Madrid",
          ],
          note: "13:30 and 15:00 Premier League slots on Saturday 26 December are not listed in our agenda — we do not show them here.",
        },
        {
          title: "Monday 21 December (doors 18:00)",
          list: [
            "21:00 LaLiga — Athletic Club v Real Betis",
            "21:00 Premier League — Chelsea v Aston Villa",
          ],
          note: "No Monday fixtures before 18:00 on our agenda.",
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/nfl-christmas-day-friday-25-december-sol", label: "NFL Christmas Day Friday 25 December" },
        { href: "/news/premier-league-boxing-day-saturday-26-december-sol", label: "Premier League Boxing Day Saturday 26 December" },
        { href: "/whats-on", label: "What's On (full list)" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/partidos-finde-18-21-diciembre-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Football on screen at Irish pub near Puerta del Sol",
    },
    es: {
      title: "Partidos del fin de semana 18–21 diciembre junto a Sol: LaLiga y Premier",
      description:
        "Del viernes 19 al lunes 21 de diciembre de 2026: saques confirmados de LaLiga y Premier League en O'Connell St junto a Sol — puerta desde las 16:00 vie–dom; lunes desde las 18:00. Horarios de nuestra agenda.",
      eyebrow: "18–21 diciembre 2026 · Sol · horarios en pantalla",
      h1: "Partidos del finde junto a la Puerta del Sol (18–21 diciembre)",
      lead:
        "Del viernes 18 al lunes por la noche, la Agenda muestra qué partidos de LaLiga y Premier llevamos en pantalla en Espoz y Mina 7. Abrimos desde las 16:00 sábado y domingo cuando hay fútbol; el lunes 21 de diciembre abrimos desde las 18:00 — nada antes figura en agenda. Los saques tempranos que no listamos tampoco aparecen aquí.",
      screeningName: "Fin de semana de fútbol junto a Sol 18–21 diciembre 2026",
      sections: [
        {
          title: "Viernes 18 de diciembre",
          paras: [
            "El viernes abrimos desde las 16:00 — mira la Agenda para la fila confirmada esa noche. El sábado empieza el bloque fuerte de LaLiga y Premier.",
          ],
        },
        {
          title: "Sábado 19 de diciembre (puerta 16:00)",
          list: [
            "16:00 Premier League — Bournemouth–Coventry, Leeds–Fulham, Manchester City–Hull (tres partidos)",
            "16:15 LaLiga — Valencia–Espanyol",
            "18:30 LaLiga — Osasuna–Villarreal · 18:30 Premier League — Liverpool–Tottenham",
            "21:00 LaLiga — Barcelona–Real Sociedad",
          ],
        },
        {
          title: "Domingo 20 de diciembre (puerta 16:00)",
          list: [
            "16:15 LaLiga — Celta–Atlético de Madrid",
            "17:30 Premier League — Arsenal–Manchester United",
            "18:30 LaLiga — Getafe–Levante · Alavés–Elche",
            "21:00 LaLiga — Deportivo–Real Madrid",
          ],
          note: "Los saques de Premier a las 13:30 y 15:00 del sábado 26 de diciembre no están en nuestra agenda — no los mostramos aquí.",
        },
        {
          title: "Lunes 21 de diciembre (puerta 18:00)",
          list: [
            "21:00 LaLiga — Athletic Club–Real Betis",
            "21:00 Premier League — Chelsea–Aston Villa",
          ],
          note: "Ningún partido del lunes antes de las 18:00 en nuestra agenda.",
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más en O'Connell St",
      links: [
        { href: "/es/noticias/nfl-dia-navidad-viernes-25-diciembre-sol", label: "NFL día de Navidad, viernes 25 de diciembre" },
        { href: "/es/noticias/premier-league-boxing-day-sabado-26-diciembre-sol", label: "Premier League Boxing Day, sábado 26 de diciembre" },
        { href: "/es/whats-on", label: "Agenda (lista completa)" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/weekend-matches-18-21-december-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Fútbol en pantalla en pub irlandés junto a Puerta del Sol",
    },
  },
};