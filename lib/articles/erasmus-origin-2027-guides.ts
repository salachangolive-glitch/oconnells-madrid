/**
 * Guías SEO Erasmus / Study Abroad enero 2027 por mercado de origen
 * (orden del dueño vía DG, 26 dic 2026, ask-vb72wr + ajuste ask-55vyvg).
 * Prioridad 1: EE. UU. (3 guías en inglés US). Prioridad 2: UK/Irlanda (en),
 * Italia (it), Francia (fr), Alemania/Austria (de).
 * Reglas: CTA Google Maps exacto, 0 precios, 0 reservas/mesas/teléfono,
 * 0 alcohol/marcas/TV, 0 palabras prohibidas, sin otros locales.
 */

export type OriginGuideId =
  | "us-main"
  | "us-sports"
  | "us-nightlife"
  | "uk-ie"
  | "it"
  | "fr"
  | "de";

export type OriginGuideLang = "en" | "it" | "fr" | "de";

export type OriginGuide = {
  id: OriginGuideId;
  lang: OriginGuideLang;
  market: string;
  path: string;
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
  faqTitle: string;
  faq: { q: string; a: string }[];
  linksTitle: string;
  /** Short label used when other pages link to this guide. */
  linkLabel: string;
};

const ADDRESS_LABEL = "O'Connell St · Calle de Espoz y Mina, 7, 28012 Madrid";

const HOURS_EN_US = [
  "Monday–Thursday: 18:00–03:00",
  "Friday: 16:00–03:30",
  "Saturday: 16:00–03:30",
  "Sunday: 16:00–03:00",
] as const;

export const ORIGIN_GUIDES_PUBLISHED = "2026-12-26";

export const ORIGIN_GUIDES: Record<OriginGuideId, OriginGuide> = {
  "us-main": {
    id: "us-main",
    lang: "en",
    market: "US Study Abroad · Spring 2027",
    path: "/news/us-study-abroad-madrid-spring-2027-sol",
    title: "US Study Abroad Madrid Spring 2027: guide near Sol",
    description:
      "US study abroad in Madrid, spring 2027? Guide for NYU, SLU, Syracuse, BU, Suffolk, CIEE and IES students: NFL Playoffs, NBA and a meeting point near Sol.",
    eyebrow: "US Study Abroad · Spring 2027 · Madrid",
    h1: "US Study Abroad in Madrid, Spring 2027: your guide near Puerta del Sol",
    lead: "Coming to Madrid from the US for the spring 2027 semester? This guide is for American students from New York, Boston, Chicago, Washington, D.C., California, Texas and Florida, and for programs such as NYU Madrid, SLU Madrid, Syracuse Madrid, Boston University, Suffolk Madrid, CIEE and IES Abroad. It covers arrival timing, getting around from Puerta del Sol, American and European sports in January, and an international meeting point less than a minute from Sol.",
    addressLabel: ADDRESS_LABEL,
    solLine: "Less than a minute from Puerta del Sol · Central Madrid",
    hoursLabel: "Opening hours (Madrid time)",
    hoursLines: HOURS_EN_US,
    mapsCta: "Get directions (Google Maps)",
    linkLabel: "US Study Abroad Madrid Spring 2027: guide near Sol",
    sections: [
      {
        title: "When US spring programs arrive in Madrid in January 2027",
        paras: [
          "Spring arrivals are spread across the first half of January, and each program sets its own calendar. Saint Louis University Madrid lists orientation for visiting students on Friday, January 8, 2027. Syracuse Madrid asks students to arrive on January 13, with orientation on January 14–15 and classes from January 18. IES Abroad Madrid lists its spring term from January 13 to May 8, 2027, Middlebury's Madrid programs ask students to arrive by January 13, and CIEE's Semester in Madrid runs January 18 – May 15, 2027. Boston University describes its spring term as mid-January to late May.",
          "Always check your own program's arrival instructions. Whatever the date, the first days follow the same pattern: orientation, settling into your housing and meeting the people you will spend the semester with.",
        ],
      },
      {
        title: "Programs and home campuses this guide is written for",
        list: [
          "Madrid programs: NYU Madrid, SLU Madrid, Syracuse University Madrid, Boston University Madrid, Suffolk University Madrid, CIEE Madrid and IES Abroad Madrid.",
          "Home cities and campuses: New York, Boston, Chicago, Washington, D.C., Los Angeles and the rest of California, Texas and Florida.",
          "Students from other US colleges who join a Madrid program for one semester or the full academic year.",
        ],
      },
      {
        title: "Getting to Puerta del Sol from your campus or neighborhood",
        list: [
          "Metro Sol connects Line 1, Line 2 and Line 3. Line 3 runs through Argüelles and Moncloa toward Ciudad Universitaria, the Complutense and Politécnica campus area.",
          "Cercanías commuter trains stop under Sol on lines C-3 and C-4, linking Chamartín, Nuevos Ministerios and Atocha, and running south toward Getafe and Leganés, where Universidad Carlos III has campuses.",
          "From Sol you can walk to Plaza Mayor, Gran Vía, Ópera, Huertas and the Barrio de las Letras in a few minutes.",
        ],
      },
      {
        title: "American sports in January 2027, on Madrid time",
        paras: [
          "January is playoff season in the NFL, the NBA regular season is in full swing and college football closes its season with the bowl games and the national championship. In Madrid, evening games from the US usually start late at night, and some West Coast games run past midnight.",
          "Madrid is on Central European Time (CET) in January: 6 hours ahead of Eastern Time, 7 ahead of Central Time and 9 ahead of Pacific Time. Our guide to NFL Playoffs and NBA in Madrid for US students explains the time difference with examples.",
        ],
      },
      {
        title: "European sports American students discover in Madrid",
        paras: [
          "Many American students watch European soccer for the first time while studying in Madrid. January brings Premier League weekends, LaLiga, Copa del Rey rounds and EuroLeague basketball, and the Six Nations rugby championship starts in February. It is an easy way to share a game with classmates from Spain, Italy, France, Germany or Ireland.",
        ],
      },
      {
        title: "An international meeting point less than a minute from Sol",
        paras: [
          "O'Connell St is an Irish pub at Calle de Espoz y Mina, 7, less than a minute on foot from Puerta del Sol. It works as an international meeting point for students who have just arrived: easy to describe, easy to find, and in the middle of the city.",
          "We open Monday to Thursday from 18:00 to 03:00, Friday and Saturday from 16:00 to 03:30, and Sunday from 16:00 to 03:00. Live sport is shown on our screens; check What's On for the confirmed games in Madrid time.",
        ],
      },
    ],
    faqTitle: "Quick answers for US students",
    faq: [
      {
        q: "Where is O'Connell St?",
        a: "At Calle de Espoz y Mina, 7, 28012 Madrid, less than a minute from Puerta del Sol. The street runs south from the east side of the square.",
      },
      {
        q: "How do I get there from Moncloa or Ciudad Universitaria?",
        a: "Metro Line 3 connects Moncloa and Argüelles directly with Sol.",
      },
      {
        q: "What time is a US evening game in Madrid?",
        a: "In January, add 6 hours to Eastern Time, 7 to Central Time and 9 to Pacific Time.",
      },
    ],
    linksTitle: "More guides for your spring semester",
  },

  "us-sports": {
    id: "us-sports",
    lang: "en",
    market: "US Study Abroad · NFL Playoffs & NBA · January 2027",
    path: "/news/nfl-playoffs-nba-madrid-us-students-january-2027-sol",
    title: "NFL Playoffs & NBA in Madrid for US students, Jan 2027",
    description:
      "Where to watch NFL Playoffs and NBA in Madrid near Sol as a US study abroad student in January 2027: Madrid vs ET, CT and PT times and an international meeting point.",
    eyebrow: "US students · NFL Playoffs & NBA · January 2027",
    h1: "Where to watch NFL Playoffs and NBA in Madrid near Sol for US students (January 2027)",
    lead: "If you are a US study abroad student in Madrid in January 2027, the hardest part of following the NFL Playoffs, the NBA or college football is the clock. This guide explains Madrid time against Eastern, Central and Pacific Time, what January looks like for American sports, and where to meet near Puerta del Sol.",
    addressLabel: ADDRESS_LABEL,
    solLine: "Less than a minute from Puerta del Sol · Central Madrid",
    hoursLabel: "Opening hours (Madrid time)",
    hoursLines: HOURS_EN_US,
    mapsCta: "Get directions (Google Maps)",
    linkLabel: "NFL Playoffs & NBA in Madrid for US students (January 2027)",
    sections: [
      {
        title: "Madrid time vs Eastern, Central and Pacific Time in January",
        paras: [
          "In January, Madrid is on Central European Time (CET, UTC+1), while the US is on standard time. Madrid is 6 hours ahead of Eastern Time, 7 hours ahead of Central Time and 9 hours ahead of Pacific Time.",
        ],
        list: [
          "1:00 PM ET = 7:00 PM in Madrid.",
          "4:25 PM ET = 10:25 PM in Madrid.",
          "8:15 PM ET = 2:15 AM in Madrid (early Monday morning if the game is on Sunday night).",
          "7:30 PM CT = 2:30 AM in Madrid.",
          "5:00 PM PT = 2:00 AM in Madrid.",
        ],
      },
      {
        title: "NFL Playoffs in January 2027",
        paras: [
          "The NFL regular season ends with Week 18 in early January, and the playoffs follow over the next weekends of January, leading to the Super Bowl in February. Playoff weekends usually mix afternoon and evening kickoffs in the US, which means late evening and late night starts in Madrid.",
          "Kickoff times are confirmed by the league week by week. What's On lists the games confirmed for our screens in Madrid time, so check it before you head out.",
        ],
      },
      {
        title: "NBA and college basketball",
        paras: [
          "NBA games tip off in the evening in the US, so most of them start late at night or after midnight in Madrid. College basketball follows a similar pattern. Late games that start before closing can still fall within our opening hours, which run until 03:00 or 03:30 depending on the day.",
        ],
      },
      {
        title: "College football: bowls and the national championship",
        paras: [
          "College football season ends in January with the bowl games and the College Football Playoff national championship. For students from big college towns in Texas, Florida, California, the Midwest or the South, it is one of the biggest sports nights of the winter, and it lands just as the spring semester begins in Madrid.",
        ],
      },
      {
        title: "An international meeting point for US students near Sol",
        paras: [
          "O'Connell St is an Irish pub at Calle de Espoz y Mina, 7, less than a minute from Puerta del Sol, and an international meeting point for American students and sports fans from many countries.",
          "Opening hours: Monday to Thursday 18:00–03:00, Friday and Saturday 16:00–03:30, Sunday 16:00–03:00. Metro Line 3 links Sol directly with Argüelles and Moncloa, and Cercanías C-3 and C-4 stop under the square.",
        ],
      },
    ],
    faqTitle: "Quick answers about game times",
    faq: [
      {
        q: "How many hours ahead of New York is Madrid in January?",
        a: "Six hours. A 1:00 PM ET kickoff starts at 7:00 PM in Madrid.",
      },
      {
        q: "How many hours ahead of Los Angeles is Madrid in January?",
        a: "Nine hours. A 5:00 PM PT start is 2:00 AM in Madrid.",
      },
      {
        q: "Where can I see which games are on?",
        a: "What's On lists the confirmed games for the coming days in Madrid time.",
      },
    ],
    linksTitle: "Related guides",
  },

  "us-nightlife": {
    id: "us-nightlife",
    lang: "en",
    market: "US Study Abroad · Going out near Sol · Spring 2027",
    path: "/news/american-students-nightlife-meeting-point-puerta-del-sol-spring-2027",
    title: "American students: meeting point near Sol, spring 2027",
    description:
      "American students in Madrid, spring 2027: going out and meeting new friends near Puerta del Sol, with direct Metro from Moncloa, Argüelles, Chamberí and Ciudad Universitaria.",
    eyebrow: "American students · Spring 2027 · Puerta del Sol",
    h1: "American students in Madrid: going out and meeting up near Puerta del Sol (Spring 2027)",
    lead: "Starting a semester in Madrid in January 2027 and wondering where to go out and meet people? For American students, Puerta del Sol is the easiest place to agree on. This guide covers getting there from the neighborhoods and campuses where many study abroad students live and study, and an international meeting point less than a minute from the square.",
    addressLabel: ADDRESS_LABEL,
    solLine: "Less than a minute from Puerta del Sol · Central Madrid",
    hoursLabel: "Opening hours (Madrid time)",
    hoursLines: HOURS_EN_US,
    mapsCta: "Get directions (Google Maps)",
    linkLabel: "American students: going out and meeting up near Puerta del Sol (Spring 2027)",
    sections: [
      {
        title: "Why Puerta del Sol works as a meeting point",
        paras: [
          "Sol is the center of Madrid in every sense: Metro lines, commuter trains and most walks across the old town pass through it. When a group chat mixes students from NYU Madrid, SLU Madrid, Syracuse, Boston University, Suffolk, CIEE or IES Abroad who live in different neighborhoods, “meet at Sol” is the plan everyone understands.",
          "Madrid evenings start late by US standards. Dinner is often after 9 PM, and going out afterwards is normal on Thursday, Friday and Saturday nights.",
        ],
      },
      {
        title: "Direct Metro and train connections to Sol",
        list: [
          "Moncloa and Argüelles: Metro Line 3 runs directly to Sol.",
          "Ciudad Universitaria: Metro Line 6 to Moncloa or Argüelles, then Line 3 to Sol.",
          "Chamberí: Metro Line 1 runs directly to Sol.",
          "Getafe and Leganés (Universidad Carlos III area): Cercanías lines that stop under Sol.",
          "Chamartín and Nuevos Ministerios: Cercanías to Sol, or Metro Line 10 to Tribunal and a short walk.",
        ],
      },
      {
        title: "Evenings out during your first weeks",
        paras: [
          "The first weeks of the semester are when most friendships start: orientation groups, classmates, roommates and students from other programs. A fixed meeting point near Sol makes it simple to bring everyone together after class or before a night out in nearby neighborhoods such as Huertas, La Latina or Malasaña.",
          "If you follow sports, a game on the screens is an easy reason to meet, whether it is the NFL Playoffs, the NBA, the Premier League or a EuroLeague night.",
        ],
      },
      {
        title: "O'Connell St: an international meeting point less than a minute from Sol",
        paras: [
          "O'Connell St is an Irish pub at Calle de Espoz y Mina, 7. From Puerta del Sol, take the street that leaves the east side of the square heading south and walk less than a minute to number 7, a red facade with gold lettering.",
          "It has an international crowd of students, visitors and locals. Opening hours: Monday to Thursday 18:00–03:00, Friday and Saturday 16:00–03:30, Sunday 16:00–03:00.",
        ],
      },
    ],
    faqTitle: "Quick answers for going out near Sol",
    faq: [
      {
        q: "Is Sol easy to reach from Moncloa?",
        a: "Yes. Metro Line 3 connects Moncloa and Argüelles directly with Sol.",
      },
      {
        q: "How late is O'Connell St open?",
        a: "Until 03:00 Monday to Thursday and on Sunday, and until 03:30 on Friday and Saturday.",
      },
      {
        q: "How do I find the door from the square?",
        a: "From Puerta del Sol, walk down Calle de Espoz y Mina, on the east side of the square, to number 7.",
      },
    ],
    linksTitle: "More guides for American students",
  },

  "uk-ie": {
    id: "uk-ie",
    lang: "en",
    market: "UK & Ireland Erasmus · Spring 2027",
    path: "/news/uk-ireland-erasmus-madrid-spring-2027-sol",
    title: "UK & Ireland Erasmus Madrid Spring 2027 near Sol",
    description:
      "Erasmus or exchange from London, Dublin, Manchester, Edinburgh, Cork or Galway to Madrid, spring 2027? Premier League, Six Nations and a meeting point near Puerta del Sol.",
    eyebrow: "UK & Ireland · Erasmus & exchange · Spring 2027",
    h1: "UK and Ireland students in Madrid, Spring 2027: sport and meeting up near Sol",
    lead: "Coming to Madrid from the UK or Ireland for the spring 2027 semester? Whether you start from London, Manchester, Birmingham, Leeds, Edinburgh, Dublin, Cork or Galway, this guide covers watching the Premier League, the Six Nations and the Champions League, getting around from Puerta del Sol, and an Irish pub that works as an international meeting point less than a minute from the square.",
    addressLabel: ADDRESS_LABEL,
    solLine: "Less than a minute from Puerta del Sol · Central Madrid",
    hoursLabel: "Opening hours (Madrid time)",
    hoursLines: [
      "Mon–Thu: 18:00–03:00",
      "Fri: 16:00–03:30",
      "Sat: 16:00–03:30",
      "Sun: 16:00–03:00",
    ],
    mapsCta: "Get directions (Google Maps)",
    linkLabel: "UK & Ireland Erasmus Madrid Spring 2027 near Sol",
    sections: [
      {
        title: "Arriving in Madrid for the spring semester",
        paras: [
          "Students from British and Irish universities usually join Madrid's universities for the second semester, which starts in January or February depending on the faculty. The first weeks are busy with enrolment, housing and new classmates from all over Europe.",
          "Madrid is one hour ahead of the UK and Ireland, which matters when you follow kick-off times from home.",
        ],
      },
      {
        title: "Premier League, Six Nations and Champions League",
        paras: [
          "January is packed with Premier League weekends and midweek rounds, plus FA Cup ties and the Champions League league phase. The Six Nations rugby championship follows in February and March, a big moment for fans from Ireland, England, Scotland and Wales.",
          "Our screens show live sport through the week. What's On lists the confirmed fixtures in Madrid time.",
        ],
      },
      {
        title: "Getting to Sol",
        list: [
          "Metro Sol connects Line 1, Line 2 and Line 3, which runs to Argüelles and Moncloa towards Ciudad Universitaria.",
          "Cercanías lines C-3 and C-4 stop under Sol and link Chamartín, Nuevos Ministerios, Atocha, Getafe and Leganés.",
          "From Sol you can walk to Plaza Mayor, Gran Vía, La Latina and the Barrio de las Letras.",
        ],
      },
      {
        title: "An Irish pub and international meeting point near Puerta del Sol",
        paras: [
          "O'Connell St is an Irish pub at Calle de Espoz y Mina, 7, less than a minute on foot from Puerta del Sol. For students from the UK and Ireland it is a familiar setting, and for everyone else it is an easy international meeting point in the centre.",
          "Opening hours: Monday to Thursday 18:00–03:00, Friday and Saturday 16:00–03:30, Sunday 16:00–03:00.",
        ],
      },
    ],
    faqTitle: "Quick answers for UK and Ireland students",
    faq: [
      {
        q: "What is the time difference between Madrid and the UK?",
        a: "Madrid is one hour ahead of the UK and Ireland.",
      },
      {
        q: "Where is O'Connell St?",
        a: "At Calle de Espoz y Mina, 7, 28012 Madrid, less than a minute from Puerta del Sol.",
      },
    ],
    linksTitle: "Related guides",
  },

  it: {
    id: "it",
    lang: "it",
    market: "Erasmus Italia · Gennaio 2027",
    path: "/it/erasmus-italia-madrid-gennaio-2027-sol",
    title: "Erasmus Italia a Madrid gennaio 2027: sport vicino a Sol",
    description:
      "Erasmus da Milano, Roma, Bologna o Torino a Madrid a gennaio 2027? Dove vedere calcio, Serie A e Champions e uscire vicino a Puerta del Sol, da O'Connell St.",
    eyebrow: "Erasmus Italia · Gennaio 2027 · Madrid",
    h1: "Erasmus dall'Italia a Madrid, gennaio 2027: sport e serate vicino a Puerta del Sol",
    lead: "Parti in Erasmus a Madrid a gennaio 2027 da Milano, Roma, Bologna, Torino, Napoli, Firenze o Padova? Qui trovi come muoverti da Puerta del Sol, dove seguire la Serie A, la Champions League e l'Eurolega, e un pub irlandese che fa da punto di incontro internazionale a meno di un minuto da Sol.",
    addressLabel: ADDRESS_LABEL,
    solLine: "A meno di un minuto da Puerta del Sol · Centro di Madrid",
    hoursLabel: "Orari di apertura (ora di Madrid)",
    hoursLines: [
      "Lunedì–giovedì: 18:00–03:00",
      "Venerdì: 16:00–03:30",
      "Sabato: 16:00–03:30",
      "Domenica: 16:00–03:00",
    ],
    mapsCta: "Come arrivare (Google Maps)",
    linkLabel: "Erasmus Italia a Madrid, gennaio 2027 (italiano)",
    sections: [
      {
        title: "Arrivare a Madrid per il secondo semestre",
        paras: [
          "Molti studenti italiani iniziano l'Erasmus a Madrid nel secondo semestre, che parte tra gennaio e febbraio a seconda dell'università. Madrid e l'Italia hanno lo stesso fuso orario, quindi gli orari delle partite non cambiano rispetto a casa.",
          "Nei primi giorni le nuove amicizie nascono tra orientamento, lezioni e serate in centro. Avere un punto di incontro chiaro vicino a Sol rende tutto più semplice.",
        ],
      },
      {
        title: "Serie A, Champions League ed Eurolega a gennaio",
        paras: [
          "A gennaio il calcio non si ferma: Serie A, Premier League, LaLiga, Copa del Rey e la fase campionato della Champions League. Per chi ama il basket, l'Eurolega porta a Madrid squadre italiane ed europee durante tutto l'inverno.",
          "I nostri schermi trasmettono sport in diretta durante la settimana. Nella pagina What's On trovi le partite confermate in ora di Madrid.",
        ],
      },
      {
        title: "Come arrivare a Puerta del Sol",
        list: [
          "La Metro di Sol collega le linee 1, 2 e 3; la linea 3 porta ad Argüelles e Moncloa, verso la Ciudad Universitaria.",
          "I treni Cercanías C-3 e C-4 fermano sotto Sol e collegano Chamartín, Nuevos Ministerios, Atocha, Getafe e Leganés.",
          "Da Sol si raggiungono a piedi Plaza Mayor, Gran Vía, La Latina e il Barrio de las Letras.",
        ],
      },
      {
        title: "Un pub irlandese e punto di incontro internazionale vicino a Sol",
        paras: [
          "O'Connell St è un pub irlandese in Calle de Espoz y Mina, 7, a meno di un minuto a piedi da Puerta del Sol. È un punto di incontro internazionale per studenti appena arrivati, visitatori e gente di Madrid.",
          "Orari: da lunedì a giovedì 18:00–03:00, venerdì e sabato 16:00–03:30, domenica 16:00–03:00.",
        ],
      },
    ],
    faqTitle: "Domande rapide",
    faq: [
      {
        q: "Dove si trova O'Connell St?",
        a: "In Calle de Espoz y Mina, 7, 28012 Madrid, a meno di un minuto da Puerta del Sol.",
      },
      {
        q: "C'è differenza di fuso orario tra Italia e Madrid?",
        a: "No, Italia e Spagna continentale hanno lo stesso orario.",
      },
    ],
    linksTitle: "Altre guide",
  },

  fr: {
    id: "fr",
    lang: "fr",
    market: "Erasmus France · Janvier 2027",
    path: "/fr/erasmus-france-madrid-janvier-2027-sol",
    title: "Erasmus France Madrid janvier 2027 : sport près de Sol",
    description:
      "Erasmus de Paris, Lyon, Toulouse ou Bordeaux à Madrid en janvier 2027 ? Pub irlandais, sport en direct et sorties près de la Puerta del Sol, à O'Connell St.",
    eyebrow: "Erasmus France · Janvier 2027 · Madrid",
    h1: "Erasmus de France à Madrid, janvier 2027 : sport et sorties près de la Puerta del Sol",
    lead: "Tu pars en Erasmus à Madrid en janvier 2027 depuis Paris, Lyon, Toulouse, Bordeaux, Lille, Marseille ou Nantes ? Voici comment te déplacer depuis la Puerta del Sol, où suivre la Ligue 1, la Champions League et le rugby, et un pub irlandais qui sert de point de rencontre international à moins d'une minute de Sol.",
    addressLabel: ADDRESS_LABEL,
    solLine: "À moins d'une minute de la Puerta del Sol · Centre de Madrid",
    hoursLabel: "Horaires d'ouverture (heure de Madrid)",
    hoursLines: [
      "Lundi–jeudi : 18:00–03:00",
      "Vendredi : 16:00–03:30",
      "Samedi : 16:00–03:30",
      "Dimanche : 16:00–03:00",
    ],
    mapsCta: "Itinéraire (Google Maps)",
    linkLabel: "Erasmus France à Madrid, janvier 2027 (français)",
    sections: [
      {
        title: "Arriver à Madrid pour le semestre de printemps",
        paras: [
          "Beaucoup d'étudiants français commencent leur Erasmus à Madrid au second semestre, qui débute en janvier ou février selon l'université. Madrid est à la même heure que la France, donc les horaires des matchs sont les mêmes que chez toi.",
          "Les premières semaines mêlent inscriptions, logement et nouvelles rencontres. Un point de rencontre clair près de Sol facilite les soirées de groupe.",
        ],
      },
      {
        title: "Ligue 1, Champions League et rugby",
        paras: [
          "Janvier est riche en football : Ligue 1, Premier League, LaLiga, Coupe du Roi et phase de ligue de la Champions League. Côté rugby, le Tournoi des Six Nations commence en février, un rendez-vous suivi par de nombreux étudiants français et irlandais.",
          "Nos écrans diffusent du sport en direct tout au long de la semaine. La page What's On indique les matchs confirmés à l'heure de Madrid.",
        ],
      },
      {
        title: "Rejoindre la Puerta del Sol",
        list: [
          "Le métro Sol relie les lignes 1, 2 et 3 ; la ligne 3 dessert Argüelles et Moncloa, vers la Ciudad Universitaria.",
          "Les trains Cercanías C-3 et C-4 s'arrêtent sous Sol et relient Chamartín, Nuevos Ministerios, Atocha, Getafe et Leganés.",
          "Depuis Sol, on rejoint à pied la Plaza Mayor, la Gran Vía, La Latina et le Barrio de las Letras.",
        ],
      },
      {
        title: "Un pub irlandais et point de rencontre international près de Sol",
        paras: [
          "O'Connell St est un pub irlandais situé Calle de Espoz y Mina, 7, à moins d'une minute à pied de la Puerta del Sol. C'est un point de rencontre international pour les étudiants qui viennent d'arriver, les visiteurs et les Madrilènes.",
          "Horaires : du lundi au jeudi 18:00–03:00, vendredi et samedi 16:00–03:30, dimanche 16:00–03:00.",
        ],
      },
    ],
    faqTitle: "Questions rapides",
    faq: [
      {
        q: "Où se trouve O'Connell St ?",
        a: "Calle de Espoz y Mina, 7, 28012 Madrid, à moins d'une minute de la Puerta del Sol.",
      },
      {
        q: "Y a-t-il un décalage horaire entre la France et Madrid ?",
        a: "Non, la France et l'Espagne continentale sont à la même heure.",
      },
    ],
    linksTitle: "Autres guides",
  },

  de: {
    id: "de",
    lang: "de",
    market: "Erasmus Deutschland/Österreich · Januar 2027",
    path: "/de/erasmus-deutschland-oesterreich-madrid-januar-2027-sol",
    title: "Erasmus Deutschland Madrid Januar 2027: Treffpunkt Sol",
    description:
      "Erasmus aus Berlin, München, Hamburg, Köln, Frankfurt oder Wien nach Madrid im Januar 2027? Treffpunkt und Sportsbar nahe der Puerta del Sol: Bundesliga und Champions League.",
    eyebrow: "Erasmus Deutschland & Österreich · Januar 2027 · Madrid",
    h1: "Erasmus aus Deutschland und Österreich in Madrid, Januar 2027: Treffpunkt nahe der Puerta del Sol",
    lead: "Du kommst im Januar 2027 für dein Erasmus nach Madrid, aus Berlin, München, Hamburg, Köln, Frankfurt oder Wien? Hier erfährst du, wie du dich von der Puerta del Sol aus bewegst, wo du Bundesliga, Champions League und EuroLeague schauen kannst, und welcher Irish Pub als internationaler Treffpunkt weniger als eine Minute von Sol entfernt liegt.",
    addressLabel: ADDRESS_LABEL,
    solLine: "Weniger als eine Minute von der Puerta del Sol · Zentrum von Madrid",
    hoursLabel: "Öffnungszeiten (Madrider Zeit)",
    hoursLines: [
      "Montag–Donnerstag: 18:00–03:00",
      "Freitag: 16:00–03:30",
      "Samstag: 16:00–03:30",
      "Sonntag: 16:00–03:00",
    ],
    mapsCta: "Route planen (Google Maps)",
    linkLabel: "Erasmus Deutschland & Österreich in Madrid, Januar 2027 (Deutsch)",
    sections: [
      {
        title: "Ankunft in Madrid zum Frühjahrssemester",
        paras: [
          "Viele Studierende aus Deutschland und Österreich beginnen ihr Erasmus in Madrid im zweiten Semester, das je nach Universität im Januar oder Februar startet. Madrid hat dieselbe Uhrzeit wie Deutschland und Österreich, die Anstoßzeiten sind also dieselben wie zu Hause.",
          "In den ersten Wochen geht es um Einschreibung, Wohnung und neue Kontakte. Ein klarer Treffpunkt nahe Sol macht gemeinsame Abende einfach.",
        ],
      },
      {
        title: "Bundesliga, Champions League und EuroLeague",
        paras: [
          "Im Januar läuft der Fußball weiter: Bundesliga, Premier League, LaLiga, Copa del Rey und die Ligaphase der Champions League. Basketballfans finden in der EuroLeague internationale Spiele in Madrid.",
          "Auf unseren Bildschirmen läuft Live-Sport über die Woche verteilt. Auf der Seite What's On stehen die bestätigten Spiele in Madrider Zeit.",
        ],
      },
      {
        title: "So kommst du zur Puerta del Sol",
        list: [
          "Die Metro-Station Sol verbindet die Linien 1, 2 und 3; Linie 3 fährt über Argüelles und Moncloa Richtung Ciudad Universitaria.",
          "Die Cercanías-Linien C-3 und C-4 halten unter Sol und verbinden Chamartín, Nuevos Ministerios, Atocha, Getafe und Leganés.",
          "Von Sol erreichst du Plaza Mayor, Gran Vía, La Latina und das Barrio de las Letras zu Fuß.",
        ],
      },
      {
        title: "Irish Pub und internationaler Treffpunkt nahe der Puerta del Sol",
        paras: [
          "O'Connell St ist ein Irish Pub in der Calle de Espoz y Mina 7, weniger als eine Minute zu Fuß von der Puerta del Sol. Hier treffen sich neu angekommene internationale Studierende, Besucher und Madrilenen.",
          "Öffnungszeiten: Montag bis Donnerstag 18:00–03:00, Freitag und Samstag 16:00–03:30, Sonntag 16:00–03:00.",
        ],
      },
    ],
    faqTitle: "Kurze Antworten",
    faq: [
      {
        q: "Wo liegt O'Connell St?",
        a: "In der Calle de Espoz y Mina 7, 28012 Madrid, weniger als eine Minute von der Puerta del Sol.",
      },
      {
        q: "Gibt es einen Zeitunterschied zwischen Deutschland und Madrid?",
        a: "Nein, Deutschland, Österreich und Spanien haben dieselbe Uhrzeit.",
      },
    ],
    linksTitle: "Weitere Guides",
  },
};

export const ORIGIN_GUIDE_ORDER: OriginGuideId[] = [
  "us-main",
  "us-sports",
  "us-nightlife",
  "uk-ie",
  "it",
  "fr",
  "de",
];
