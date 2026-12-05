/**
 * New Year's Eve 2026 near Sol — practical logistics guide (ES primary + EN twin).
 * Order M-33 (DG, 2 Dec 2026 16:10). Owner confirmed O'Connell St opens on 31 Dec 2026.
 *
 * Angle (vs Dubliners): logistics, not "watch the chimes at the pub" / party. Before the
 * campanadas, getting out of the Sol crowd afterwards, a quiet side-street meeting point,
 * walking route and nearby Metro alternatives. Dubliners' site (sitemap read 2 Dec 2026,
 * 226 URLs) has no NYE page; they write their own.
 *
 * HARD RULES (do not add without owner/DG confirmation):
 *  - NO opening hours for the night, prices, promos, menu.
 *  - NO claims about 2026 capacity, street cuts or Metro Sol closure; only "there may be
 *    cuts and restrictions — check the Ayuntamiento and Metro de Madrid sites".
 *  - NO 2025 figures. NO brands / TV channels.
 *  - Banned words: oficial/official, mejor/best, aforo, proyector, fan zone.
 * UPDATE this page when the Ayuntamiento publishes the 2026 plan for Puerta del Sol.
 *
 * Metro facts (es.wikipedia station pages, read 2 Dec 2026; straight-line distance from the
 * GBP pin 40.4157515,-3.7022636 computed from station coordinates):
 *  Sol L1/L2/L3 + Cercanías (~180 m) · Sevilla L2 (Alcalá, 1 stop from Sol, ~430 m) ·
 *  Tirso de Molina L1 (1 stop from Sol, ~430 m) · Antón Martín L1 (2 stops, ~470 m) ·
 *  Callao L3/L5 (1 stop from Sol on L3, ~560 m) · Ópera L2/L5/Ramal (1 stop from Sol on L2, ~650 m).
 */
export type NocheviejaCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  check: { title: string; paras: string[]; linkAyto: string; linkMetro: string };
  before: { title: string; bullets: string[] };
  after: { title: string; bullets: string[] };
  meet: { title: string; paras: string[] };
  walk: { title: string; paras: string[] };
  metro: {
    title: string;
    intro: string;
    stations: { name: string; lines: string; note: string }[];
    outro: string;
  };
  know: { title: string; paras: string[] };
  find: string;
  dir: string;
  address: string;
  links: { href: string; label: string }[];
  other: { href: string; label: string; lang: string };
};

export const NOCHEVIEJA_SOL_2026 = {
  paths: {
    en: "/news/new-years-eve-sol-practical-guide",
    es: "/es/noticias/nochevieja-sol-guia-practica",
  },
  published: "2026-12-02T17:00:00+01:00",
  urls: {
    ayuntamiento: "https://www.madrid.es",
    metro: "https://www.metromadrid.es",
  },
  copy: {
    es: {
      title: "Nochevieja junto a Sol: guía práctica",
      description:
        "Nochevieja junto a Sol: antes y después de las campanadas, a pie hasta Espoz y Mina 7 y alternativas de metro cercanas. Punto de encuentro tras las uvas.",
      eyebrow: "Guía práctica · Nochevieja 2026 · jueves 31 de diciembre",
      h1: "Nochevieja junto a Sol: antes y después de las campanadas",
      lead:
        "La Puerta del Sol es el centro de la noche, pero lo que de verdad marca la diferencia es cómo planificas la salida. Esta guía reúne lo práctico: qué tener en cuenta antes de las uvas, cómo moverte después y un punto de encuentro en una calle lateral, a pocos pasos de la plaza: O'Connell St, Calle de Espoz y Mina 7.",
      check: {
        title: "Antes de nada: consulta al Ayuntamiento y a Metro",
        paras: [
          "El plan de la Puerta del Sol para Nochevieja lo define el Ayuntamiento de Madrid, y Metro de Madrid puede modificar el servicio o limitar accesos en la zona. Esta guía no da por hechos accesos, cortes ni cierres de estaciones para esta noche.",
          "Puede haber cortes y restricciones en la zona de Sol. Antes de salir de casa, mira la información publicada en las webs del Ayuntamiento de Madrid y de Metro de Madrid. Actualizaremos esta página cuando el Ayuntamiento publique el dispositivo de este año.",
        ],
        linkAyto: "Web del Ayuntamiento de Madrid",
        linkMetro: "Web de Metro de Madrid",
      },
      before: {
        title: "Antes de las campanadas",
        bullets: [
          "Acordad un punto de encuentro concreto con vuestro grupo, y un plan B por si alguien se separa: con mucha gente, la cobertura móvil puede fallar.",
          "Llevad las doce uvas ya preparadas, ropa de abrigo, calzado cómodo y el móvil con batería.",
          "Elegid de antemano vuestra ruta de vuelta y una estación de metro alternativa a Sol (más abajo tenéis cinco).",
          "Salid con margen: el centro se llena y los accesos pueden cambiar sobre la marcha. Si hay indicaciones sobre el terreno, seguidlas.",
          "O'Connell St abre en Nochevieja. El horario de esa noche todavía no está confirmado, así que no lo deis por supuesto: escribidnos antes si queréis contar con nosotros en el plan.",
        ],
      },
      after: {
        title: "Después de las campanadas: salir de Sol sin agobios",
        bullets: [
          "No hace falta salir en el primer minuto: tras las uvas mucha gente se mueve a la vez. Felicitaos, esperad a que se despeje un poco y salid en grupo pequeño.",
          "Evitad pararos en las bocas de metro y en los cruces de la plaza: suelen atascarse antes.",
          "Alejaos de la plaza por calles laterales en vez de por la salida más directa.",
          "Si la estación de Sol tiene el servicio limitado o los accesos cerrados, no esperéis allí: caminad hasta otra estación cercana (ver más abajo).",
          "Para reagruparos, quedad en una calle lateral y no en medio de la plaza. A pocos pasos está O'Connell St, en Espoz y Mina 7: fachada roja con el rótulo dorado.",
        ],
      },
      meet: {
        title: "Un punto de encuentro tranquilo junto a Sol",
        paras: [
          "Espoz y Mina es una calle lateral que sale de la Puerta del Sol hacia el sur, fuera del bullicio de la plaza. Si tu grupo se pierde entre la gente, «nos vemos en el número 7 de Espoz y Mina» es un punto de encuentro fácil de recordar y de enseñar en el mapa.",
          "Desde allí, hacia el sur, queda el barrio de las Letras (Huertas), por si queréis alejaros de la plaza a pie.",
        ],
      },
      walk: {
        title: "A pie desde la Puerta del Sol hasta Espoz y Mina 7",
        paras: [
          "Desde la Puerta del Sol, busca la Calle de Espoz y Mina, que sale del extremo este de la plaza hacia el sur, y baja hasta el número 7. Son unos 200 metros en línea recta desde la estación de Sol, aunque con mucha gente se tarda bastante más.",
          "Si los accesos a la plaza están limitados, el recorrido puede cambiar: sigue las indicaciones sobre el terreno y usa el botón «Cómo llegar» para ver la ruta actual en el mapa.",
        ],
      },
      metro: {
        title: "Alternativas de metro cerca de Sol",
        intro:
          "Si la estación de Sol (líneas 1, 2 y 3, y Cercanías) está limitada o saturada, estas estaciones reales están a unos 450–650 metros en línea recta de Espoz y Mina 7. Las distancias son aproximadas.",
        stations: [
          { name: "Sevilla", lines: "Línea 2", note: "Bajo la Calle de Alcalá, junto a la Calle de Sevilla. Una parada desde Sol. Unos 450 m." },
          { name: "Tirso de Molina", lines: "Línea 1", note: "En la plaza del mismo nombre. Una parada desde Sol. Unos 450 m." },
          { name: "Antón Martín", lines: "Línea 1", note: "En la plaza de Antón Martín. Dos paradas desde Sol. Unos 500 m." },
          { name: "Callao", lines: "Líneas 3 y 5", note: "En la plaza de Callao. Una parada desde Sol en la línea 3. Unos 550 m." },
          { name: "Ópera", lines: "Líneas 2 y 5, y Ramal", note: "En la plaza de Isabel II. Una parada desde Sol en la línea 2. Unos 650 m." },
        ],
        outro:
          "Antes de salir, comprueba en la web de Metro de Madrid qué líneas y estaciones funcionan con normalidad esa noche.",
      },
      know: {
        title: "Qué sabemos y qué no",
        paras: [
          "Sabemos que O'Connell St abre en Nochevieja. El horario de esa noche todavía no está confirmado: los horarios generales que aparecen en la web no se aplican a esa noche. Publicaremos los detalles aquí cuando estén confirmados.",
          "Tampoco damos por hechas las medidas del Ayuntamiento ni el servicio de Metro de 2026: esta guía se actualizará cuando se publique el dispositivo de este año.",
        ],
      },
      find: "Dónde estamos",
      dir: "Cómo llegar",
      address: "O'Connell St · Calle de Espoz y Mina 7 · junto a la Puerta del Sol, Madrid.",
      links: [
        { href: "/es/whats-on", label: "Agenda" },
        { href: "/es/location", label: "Ubicación y cómo llegar" },
        { href: "/es/contact", label: "Contacto" },
      ],
      other: { href: "/news/new-years-eve-sol-practical-guide", label: "Read in English", lang: "en" },
    },
    en: {
      title: "New Year's Eve near Sol: a practical guide",
      description:
        "New Year's Eve near Sol: before and after the chimes, the walk to Espoz y Mina 7 and nearby Metro alternatives. A meeting point once the grapes are done.",
      eyebrow: "Practical guide · New Year's Eve 2026 · Thursday 31 December",
      h1: "New Year's Eve near Sol: before and after the chimes",
      lead:
        "Puerta del Sol is the centre of the night, but what really makes the difference is how you plan your exit. This guide covers the practical side: what to sort before the grapes, how to move afterwards, and a meeting point on a side street a few steps from the square: O'Connell St, Calle de Espoz y Mina 7.",
      check: {
        title: "First: check the city council and Metro",
        paras: [
          "The Puerta del Sol plan for New Year's Eve is set by the Madrid city council (Ayuntamiento de Madrid), and Metro de Madrid may change service or limit access around the area. This guide does not assume any access rules, street cuts or station closures for this year.",
          "There may be cuts and restrictions around Sol. Before you head out, check the information published on the Ayuntamiento de Madrid and Metro de Madrid websites. We will update this page once the Ayuntamiento publishes this year's plan.",
        ],
        linkAyto: "Ayuntamiento de Madrid website",
        linkMetro: "Metro de Madrid website",
      },
      before: {
        title: "Before the chimes",
        bullets: [
          "Agree a specific meeting point with your group, and a plan B in case someone gets separated: in a big crowd, mobile coverage can drop.",
          "Bring your twelve grapes ready to eat, warm clothes, comfortable shoes and a charged phone.",
          "Pick your way home in advance, plus a Metro station other than Sol (five are listed below).",
          "Leave with margin: the centre fills up and access can change on the day. If there are signs or instructions on the ground, follow them.",
          "O'Connell St is open on New Year's Eve. The opening time for that night is not confirmed yet, so don't assume it: message us first if you want to include us in your plan.",
        ],
      },
      after: {
        title: "After the chimes: getting out of Sol without the crush",
        bullets: [
          "You don't need to leave in the first minute: after the grapes, a lot of people move at once. Hug your people, let it thin out a little, and leave in a small group.",
          "Don't stop at Metro entrances or crossings around the square: they tend to clog up first.",
          "Move away from the square along side streets rather than the most direct exit.",
          "If Sol station has limited service or closed entrances, don't wait there: walk to another nearby station (see below).",
          "To regroup, pick a side street rather than the middle of the square. O'Connell St is a few steps away at Espoz y Mina 7: red facade, gold lettering.",
        ],
      },
      meet: {
        title: "A calmer meeting point by Sol",
        paras: [
          "Espoz y Mina is a side street leaving Puerta del Sol towards the south, away from the bustle of the square. If your group gets lost in the crowd, “see you at number 7, Espoz y Mina” is an easy meeting point to remember and to show on a map.",
          "To the south lies the Las Letras (Huertas) neighbourhood, if you want to walk away from the square.",
        ],
      },
      walk: {
        title: "On foot from Puerta del Sol to Espoz y Mina 7",
        paras: [
          "From Puerta del Sol, find Calle de Espoz y Mina, which leaves the east end of the square heading south, and walk down to number 7. It is roughly 200 metres in a straight line from Sol station, though with a crowd it takes a lot longer.",
          "If access to the square is limited, the route may change: follow the signs on the ground and use the “Get directions” button to see the current route on the map.",
        ],
      },
      metro: {
        title: "Metro alternatives near Sol",
        intro:
          "If Sol station (lines 1, 2 and 3, and Cercanías) is limited or overcrowded, these real stations are roughly 450–650 metres in a straight line from Espoz y Mina 7. Distances are approximate.",
        stations: [
          { name: "Sevilla", lines: "Line 2", note: "Under Calle de Alcalá, at Calle de Sevilla. One stop from Sol. About 450 m." },
          { name: "Tirso de Molina", lines: "Line 1", note: "On the square of the same name. One stop from Sol. About 450 m." },
          { name: "Antón Martín", lines: "Line 1", note: "On Plaza de Antón Martín. Two stops from Sol. About 500 m." },
          { name: "Callao", lines: "Lines 3 and 5", note: "On Plaza del Callao. One stop from Sol on line 3. About 550 m." },
          { name: "Ópera", lines: "Lines 2 and 5, and the Ramal", note: "On Plaza de Isabel II. One stop from Sol on line 2. About 650 m." },
        ],
        outro:
          "Before you leave, check the Metro de Madrid website for which lines and stations are running normally that night.",
      },
      know: {
        title: "What we know and what we don't",
        paras: [
          "We know O'Connell St is open on New Year's Eve. The opening time for that night is not confirmed yet: the general hours shown elsewhere on this site do not apply to that night. We will publish the details here once they are confirmed.",
          "We also don't assume the city council's measures or Metro service for 2026: this guide will be updated when this year's plan is published.",
        ],
      },
      find: "Find us",
      dir: "Get directions",
      address: "O'Connell St · Calle de Espoz y Mina 7 · by Puerta del Sol, Madrid.",
      links: [
        { href: "/whats-on", label: "What's On" },
        { href: "/location", label: "Location and how to get here" },
        { href: "/contact", label: "Contact" },
      ],
      other: { href: "/es/noticias/nochevieja-sol-guia-practica", label: "Leer en español", lang: "es" },
    },
  },
} as const;
