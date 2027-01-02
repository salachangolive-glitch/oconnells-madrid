import { ADDRESS, HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export type Erasmus2027Locale = "en" | "es";

export type Erasmus2027Copy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  addressLabel: string;
  solLine: string;
  hoursLabel: string;
  hoursLines: readonly string[];
  mapsCta: string;
  sections: {
    title: string;
    paras?: string[];
    list?: string[];
  }[];
  linksTitle: string;
  links: { href: string; label: string }[];
  otherLang: { href: string; label: string; lang: string };
};

export const ERASMUS_WELCOME_JAN_2027 = {
  paths: {
    en: "/news/erasmus-madrid-january-2027-welcome-guide-sol",
    es: "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol",
  },
  published: "2026-12-23",
  mapsUrl: MAPS_URL,
  copy: {
    en: {
      title: "Erasmus Madrid January 2027: welcome guide near Sol",
      description:
        "Arriving in Madrid for the January 2027 Erasmus semester? Practical guide to Puerta del Sol, Metro links and your international meeting point at O'Connell St, Espoz y Mina 7.",
      eyebrow: "Erasmus · January 2027 · Central Madrid",
      h1: "Erasmus in Madrid January 2027: welcome guide in Sol",
      lead: "Starting your second semester in Madrid in January 2027? Here is a straightforward orientation to central Madrid, getting around from Puerta del Sol, and meeting fellow international students at O'Connell St, less than a minute from Sol.",
      addressLabel: `${SITE_NAME} · ${ADDRESS.full}`,
      solLine: "Less than a minute from Puerta del Sol · Central Madrid",
      hoursLabel: "Opening hours (Madrid time)",
      hoursLines: HOURS.linesEn,
      mapsCta: "Get directions (Google Maps)",
      sections: [
        {
          title: "Arriving in Madrid for the January 2027 semester",
          paras: [
            "January is when thousands of Erasmus and exchange students arrive for the spring semester across Madrid's universities. In your first week, most orientation plans, flat visits and group meetups gravitate around Puerta del Sol because every central neighbourhood radiates out from the square.",
            "From Sol you can walk in five to fifteen minutes to Plaza Mayor, Ópera, Gran Vía, Barrio de las Letras, Lavapiés, Chueca and Malasaña. Keeping one clear meeting point right off the square makes it easy to gather new classmates without getting lost in side streets.",
          ],
        },
        {
          title: "Getting around from Puerta del Sol",
          list: [
            "Metro de Madrid at Sol connects Line 1 (north–south), Line 2 (east–west) and Line 3 (Moncloa and Ciudad Universitaria via Argüelles).",
            "Cercanías commuter trains stop directly under Sol (lines C-3 and C-4), linking Chamartín, Nuevos Ministerios, Atocha and southern campuses.",
            "Metro runs daily from 06:00 until 01:30, and night buses (búhos) depart from nearby Plaza de Cibeles all night.",
          ],
        },
        {
          title: "An international meeting point less than a minute from Sol",
          paras: [
            "O'Connell St is located at Calle de Espoz y Mina, 7, less than a minute on foot from Puerta del Sol. International students, visitors and locals gather here throughout the week in a lively central pub atmosphere.",
            "Whether you want to meet flatmates after afternoon lectures or catch up with friends at the weekend, we open every day from 18:00 Monday to Thursday and from 16:00 Friday to Sunday.",
          ],
        },
        {
          title: "Live sport on our screens every week",
          paras: [
            "If you follow football, basketball, rugby, tennis, NFL or Formula 1 from back home, our screens show major live fixtures across the week. Check our weekly schedule page to see upcoming fixtures in Madrid local time.",
          ],
        },
      ],
      linksTitle: "Useful links for your semester",
      links: [
        { href: "/erasmus", label: "Erasmus nights near Sol" },
        { href: "/news/us-study-abroad-madrid-spring-2027-sol", label: "US Study Abroad Madrid Spring 2027: guide near Sol" },
        { href: "/news/nfl-playoffs-nba-madrid-us-students-january-2027-sol", label: "NFL Playoffs & NBA in Madrid for US students (January 2027)" },
        { href: "/news/american-students-nightlife-meeting-point-puerta-del-sol-spring-2027", label: "American students: going out and meeting up near Puerta del Sol (Spring 2027)" },
        { href: "/news/uk-ireland-erasmus-madrid-spring-2027-sol", label: "UK & Ireland Erasmus Madrid Spring 2027 near Sol" },
        { href: "/it/erasmus-italia-madrid-gennaio-2027-sol", label: "Erasmus Italia a Madrid, gennaio 2027 (italiano)" },
        { href: "/fr/erasmus-france-madrid-janvier-2027-sol", label: "Erasmus France à Madrid, janvier 2027 (français)" },
        { href: "/de/erasmus-deutschland-oesterreich-madrid-januar-2027-sol", label: "Erasmus Deutschland & Österreich in Madrid, Januar 2027 (Deutsch)" },
        { href: "/whats-on", label: "What's On — live sport schedule" },
        { href: "/location", label: "Location & directions (Espoz y Mina 7)" },
        { href: "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol", label: "Leer esta guía en español" },
      ],
      otherLang: {
        href: "/es/noticias/guia-bienvenida-erasmus-enero-2027-madrid-sol",
        label: "Versión en español",
        lang: "es",
      },
    },
    es: {
      title: "Guía de bienvenida Erasmus enero 2027 en Madrid centro",
      description:
        "¿Llegas de Erasmus a Madrid en enero de 2027? Guía práctica de Puerta del Sol, metro y punto de encuentro internacional en O'Connell St, Calle de Espoz y Mina, 7.",
      eyebrow: "Erasmus · Enero 2027 · Madrid centro",
      h1: "Guía de bienvenida Erasmus enero 2027 en Madrid centro",
      lead: "¿Empiezas el segundo cuatrimestre de Erasmus en Madrid en enero de 2027? Aquí tienes una guía práctica para orientarte en el centro, moverte desde Puerta del Sol y quedar con estudiantes internacionales en O'Connell St, a menos de un minuto de Sol.",
      addressLabel: `${SITE_NAME} · ${ADDRESS.full}`,
      solLine: "A menos de un minuto de Puerta del Sol · Madrid centro",
      hoursLabel: "Horario habitual (hora de Madrid)",
      hoursLines: HOURS.linesEs,
      mapsCta: "Cómo llegar (Google Maps)",
      sections: [
        {
          title: "Llegar a Madrid en enero de 2027 para el segundo cuatrimestre",
          paras: [
            "Enero marca la llegada de miles de estudiantes Erasmus e internacionales a las universidades de Madrid. Durante las primeras semanas, casi todos los planes de bienvenida, visitas de pisos y quedadas de grupo pasan por Puerta del Sol, el punto más céntrico y fácil de ubicar de la ciudad.",
            "Desde Sol llegas andando en entre cinco y quince minutos a Plaza Mayor, Ópera, Gran Vía, Barrio de las Letras, Lavapiés, Chueca y Malasaña. Tener un punto de encuentro claro junto a la plaza simplifica cualquier quedada con compañeros nuevos.",
          ],
        },
        {
          title: "Moverse por el centro desde Puerta del Sol",
          list: [
            "La estación de Metro de Madrid en Sol conecta las líneas 1 (norte–sur), 2 (este–oeste) y 3 (directa hacia Moncloa y zona universitaria).",
            "Cercanías para bajo la plaza (líneas C-3 y C-4), conectando con Chamartín, Nuevos Ministerios, Atocha y campus del sur.",
            "El metro funciona todos los días de 06:00 a 01:30, y los autobuses nocturnos (búhos) salen toda la noche desde la cercana Plaza de Cibeles.",
          ],
        },
        {
          title: "Punto de encuentro internacional a menos de un minuto de Sol",
          paras: [
            "O'Connell St está en Calle de Espoz y Mina, 7, a menos de un minuto andando desde Puerta del Sol. Durante toda la semana reúne a estudiantes internacionales, viajeros y gente de Madrid en un ambiente cercano en pleno centro.",
            "Tanto entre semana al salir de clase como el fin de semana, abrimos todos los días: de lunes a jueves desde las 18:00 y de viernes a domingo desde las 16:00.",
          ],
        },
        {
          title: "Deporte en directo en nuestras pantallas",
          paras: [
            "Si sigues fútbol, baloncesto, rugby, tenis, NFL o Fórmula 1, en nuestras pantallas puedes ver los grandes eventos deportivos de cada semana. Consulta nuestra agenda para comprobar los partidos confirmados en hora de Madrid.",
          ],
        },
      ],
      linksTitle: "Enlaces útiles para tu cuatrimestre",
      links: [
        { href: "/es/erasmus", label: "Erasmus en Madrid junto a Sol" },
        { href: "/news/us-study-abroad-madrid-spring-2027-sol", label: "Study Abroad EE. UU. en Madrid, primavera 2027 (inglés)" },
        { href: "/news/nfl-playoffs-nba-madrid-us-students-january-2027-sol", label: "NFL Playoffs y NBA en Madrid para estudiantes de EE. UU. (inglés)" },
        { href: "/news/american-students-nightlife-meeting-point-puerta-del-sol-spring-2027", label: "Estudiantes americanos: punto de encuentro junto a Sol (inglés)" },
        { href: "/news/uk-ireland-erasmus-madrid-spring-2027-sol", label: "Erasmus Reino Unido e Irlanda en Madrid, primavera 2027 (inglés)" },
        { href: "/it/erasmus-italia-madrid-gennaio-2027-sol", label: "Erasmus Italia a Madrid, gennaio 2027 (italiano)" },
        { href: "/fr/erasmus-france-madrid-janvier-2027-sol", label: "Erasmus France à Madrid, janvier 2027 (français)" },
        { href: "/de/erasmus-deutschland-oesterreich-madrid-januar-2027-sol", label: "Erasmus Deutschland & Österreich in Madrid, Januar 2027 (Deutsch)" },
        { href: "/es/whats-on", label: "Agenda deportiva semanal" },
        { href: "/es/location", label: "Ubicación y cómo llegar (Espoz y Mina 7)" },
        { href: "/news/erasmus-madrid-january-2027-welcome-guide-sol", label: "Read this guide in English" },
      ],
      otherLang: {
        href: "/news/erasmus-madrid-january-2027-welcome-guide-sol",
        label: "English version",
        lang: "en",
      },
    },
  } satisfies Record<Erasmus2027Locale, Erasmus2027Copy>,
} as const;
