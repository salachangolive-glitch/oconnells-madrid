import type { MatchArticleData } from "@/components/MatchNewsArticle";

/**
 * Organic promotion (P0 owner 18 Dec 2026): plans near Puerta del Sol after the
 * Christmas lights — no Localo, no prices. Hours from lib/venue.ts only.
 * Visible through 6 January 2027 (Madrid).
 */
export const ORGANIC_CHRISTMAS_LIGHTS_PLANS: MatchArticleData = {
  paths: {
    en: "/news/christmas-lights-plans-near-sol",
    es: "/es/noticias/planes-luces-navidad-junto-sol",
  },
  published: "2026-12-18T08:00:00+01:00",
  startDate: "2027-01-06T23:59:00+01:00",
  sport: "Event",
  sportsEventName: "Christmas lights near Puerta del Sol",
  homeTeam: "Puerta del Sol",
  awayTeam: "Christmas lights",
  venue: "O'Connell St",
  venueLocality: "Madrid",
  copy: {
    en: {
      title: "After the Christmas lights in Sol: where to carry on near Espoz y Mina 7",
      description:
        "Christmas lights at Puerta del Sol, then drinks or sport nearby: O'Connell St Irish pub at Calle de Espoz y Mina 7, less than a minute from Sol. Thursday €1 shots; weekend sport on our screens.",
      eyebrow: "Christmas in Madrid · Puerta del Sol · through 6 January 2027",
      h1: "Seen the lights? Keep the evening going next to Sol",
      lead:
        "The Christmas decorations around Puerta del Sol draw the crowds early — when you want to sit down, talk and stay in the centre, O'Connell St is an Irish pub at Espoz y Mina 7, less than a minute from the square on foot. No need to cross the city: Thursday means Thursday €1 shots at the bar, and the week's confirmed matches are on our screens.",
      screeningName: "Evening near Sol after the Christmas lights",
      sections: [
        {
          title: "A simple loop",
          list: [
            "Walk the lights around Sol and the side streets",
            "Espoz y Mina 7 — red facade, gold lettering, one minute from the square",
            "Drinks, sport on screen, open until 03:00–03:30 depending on the night",
          ],
          note: "Published hours on this site are the source: Mon–Thu 18:00–03:00, Fri–Sat 16:00–03:30, Sun 16:00–03:00.",
        },
        {
          title: "What is on while you are here",
          paras: [
            "The fixture list for the coming days — LaLiga, Premier League, NFL Christmas games — is on What's On. We only list kick-offs that fit our opening times.",
            "If you are planning the long Christmas weekend, our weekend match guide and Boxing Day Premier guide are linked below.",
          ],
        },
      ],
      find: "Find us",
      dir: "Get directions (Google Maps)",
      more: "More from O'Connell St",
      links: [
        { href: "/news/three-kings-parade-madrid-2027-after-parade-sol", label: "Three Kings parade, Tue 5 Jan: meet near Sol afterwards" },
        { href: "/news/tardeo-and-drinks-near-sol", label: "Tardeo and drinks near Sol" },
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location and hours" },
      ],
      other: {
        href: "/es/noticias/planes-luces-navidad-junto-sol",
        label: "Leer en español",
        lang: "es",
      },
      alt: "Warm-lit Irish pub interior near Puerta del Sol, Madrid",
    },
    es: {
      title: "Tras las luces de Navidad en Sol: seguir la noche junto a Espoz y Mina 7",
      description:
        "Luces de Navidad en la Puerta del Sol y después tomar algo o ver deporte cerca: pub irlandés O'Connell St en Espoz y Mina 7, a menos de un minuto de Sol. Jueves chupitos a 1 €; deporte de la semana en nuestras pantallas.",
      eyebrow: "Navidad en Madrid · Puerta del Sol · hasta el 6 de enero de 2027",
      h1: "¿Luces vistas? Sigue la tarde-noche junto a Sol",
      lead:
        "La decoración navideña de la Puerta del Sol concentra gente al atardecer — cuando buscas sitio para sentarte, charlar y quedarte en el centro, O'Connell St es un pub irlandés en Espoz y Mina 7, a menos de un minuto a pie de la plaza. Los jueves hay chupitos a 1 € en barra, y los partidos confirmados de la semana van en nuestras pantallas.",
      screeningName: "Tarde-noche junto a Sol después de las luces",
      sections: [
        {
          title: "Un plan sencillo",
          list: [
            "Pasear las luces de Sol y calles cercanas",
            "Espoz y Mina 7 — fachada roja, letras doradas, a un minuto de la plaza",
            "Copas, deporte en pantalla, abierto hasta las 03:00–03:30 según el día",
          ],
          note: "Los horarios publicados en esta web son la referencia: lun–jue 18:00–03:00, vie–sáb 16:00–03:30, dom 16:00–03:00.",
        },
        {
          title: "Qué hay mientras estás aquí",
          paras: [
            "La agenda de los próximos días — LaLiga, Premier League, NFL de Navidad — está en ¿Qué hay?. Solo listamos saques que encajan con nuestra apertura.",
            "Si organizas el puente, enlazamos abajo la guía del fin de semana 18–21 y la del Boxing Day de la Premier.",
          ],
        },
      ],
      find: "Cómo llegar",
      dir: "Cómo llegar (Google Maps)",
      more: "Más en O'Connell St",
      links: [
        { href: "/es/noticias/cabalgata-reyes-madrid-2027-despues-sol", label: "Cabalgata de Reyes, mar 5 ene: quedad después junto a Sol" },
        { href: "/es/noticias/tardeo-y-copas-junto-sol", label: "Tardeo y copas junto a Sol" },
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación y horarios" },
      ],
      other: {
        href: "/news/christmas-lights-plans-near-sol",
        label: "Read in English",
        lang: "en",
      },
      alt: "Interior de pub irlandés iluminado junto a Puerta del Sol, Madrid",
    },
  },
};