import Link from "next/link";
import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";

/** Internal links to upcoming match/event notes; each drops after its day. */
const NOTES: { day: string; en?: [string, string]; es?: [string, string] }[] = [
  { day: "2026-11-05", en: ["/news/getafe-brighton-thursday-night-sol", "Getafe v Brighton · Thu 5 Nov"], es: ["/es/noticias/getafe-brighton-jueves-sol", "Getafe–Brighton · jue 5 nov"] },
  { day: "2026-11-10", en: ["/news/bryan-adams-madrid-gig-night-sol", "Bryan Adams gig night · Tue 10 Nov"] },
  { day: "2026-11-12", en: ["/news/real-madrid-crvena-zvezda-thursday-sol", "Real Madrid v Crvena Zvezda · Thu 12 Nov"], es: ["/es/noticias/real-madrid-crvena-zvezda-jueves-sol", "Real Madrid–Crvena Zvezda · jue 12 nov"] },
  { day: "2026-11-13", en: ["/news/serbia-germany-friday-night-sol", "Serbia v Germany · Fri 13 Nov"] },
  { day: "2026-11-15", en: ["/news/spain-england-sunday-night-sol", "Spain v England · Sun 15 Nov"], es: ["/es/noticias/espana-inglaterra-domingo-sol", "España–Inglaterra · dom 15 nov"] },
  { day: "2026-11-16", en: ["/news/germany-netherlands-monday-night-sol", "Germany v Netherlands · Mon 16 Nov"] },
  { day: "2026-11-18", en: ["/news/inter-fans-madrid-womens-champions-league-sol", "Inter fans · Women's Champions League · Wed 18 Nov"], es: ["/es/noticias/aficionados-inter-madrid-champions-femenina-sol", "Afición Inter · Champions femenina · mié 18 nov"] },
  { day: "2026-11-21", en: ["/news/real-madrid-celta-saturday-night-sol", "Real Madrid v Celta · Sat 21 Nov"] },
  { day: "2026-11-22", en: ["/news/liverpool-manchester-united-sunday-sol", "Liverpool v Man United · Sun 22 Nov"], es: ["/es/noticias/liverpool-manchester-united-domingo-sol", "Liverpool–Man United · dom 22 nov"] },
  { day: "2026-11-23", en: ["/news/tokio-hotel-madrid-gig-night-sol", "Tokio Hotel gig night · Mon 23 Nov"] },
  { day: "2026-11-24", en: ["/news/real-madrid-psv-tuesday-night-sol", "Real Madrid v PSV · Tue 24 Nov"] },
  { day: "2026-11-25", en: ["/news/real-madrid-zalgiris-wednesday-night-sol", "Real Madrid v Žalgiris · Wed 25 Nov"] },
  { day: "2026-11-28", en: ["/news/real-madrid-alaves-saturday-night-sol", "Real Madrid v Alavés · Sat 28 Nov"] },
  { day: "2026-11-29", en: ["/news/arsenal-manchester-city-sunday-sol", "Arsenal v Man City · Sun 29 Nov"], es: ["/es/noticias/arsenal-manchester-city-domingo-sol", "Arsenal–Man City · dom 29 nov"] },
  { day: "2026-12-03", en: ["/news/real-madrid-barcelona-basketball-thursday-sol", "Real Madrid v Barça basketball · Thu 3 Dec"], es: ["/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol", "Real Madrid–Barça baloncesto · jue 3 dic"] },
  { day: "2026-12-03", en: ["/news/real-madrid-barcelona-basketball-tonight-timeline-sol", "Real Madrid v Barça tonight: timeline · Thu 3 Dec"], es: ["/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol", "Real Madrid–Barça hoy: horarios · jue 3 dic"] },
  { day: "2026-12-11", en: ["/news/elche-sevilla-friday-night-sol", "Elche v Sevilla · Fri 11 Dec"], es: ["/es/noticias/elche-sevilla-viernes-sol", "Elche–Sevilla · vie 11 dic"] },
  { day: "2026-12-12", en: ["/news/leinster-sale-champions-cup-saturday-sol", "Leinster v Sale Sharks rugby · Sat 12 Dec"], es: ["/es/noticias/leinster-sale-champions-cup-sabado-sol", "Leinster–Sale Sharks rugby · sáb 12 dic"] },
  { day: "2026-12-12", en: ["/news/saturday-12-december-rugby-premier-league-sol", "Saturday 12 Dec: rugby and Premier League, hour by hour"], es: ["/es/noticias/sabado-12-diciembre-rugby-premier-sol", "Sábado 12 dic: rugby y Premier, hora a hora"] },
  { day: "2026-12-12", en: ["/news/sale-sharks-fans-madrid-meeting-point-sol", "Sale Sharks fans: meeting point · Sat 12 Dec"], es: ["/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol", "Afición de Sale Sharks: punto de encuentro · sáb 12 dic"] },
  { day: "2026-12-12", en: ["/news/leinster-sale-first-rugby-match-guide-sol", "First rugby match? Leinster v Sale explained · Sat 12 Dec"], es: ["/es/noticias/leinster-sale-primer-partido-rugby-guia-sol", "¿Primer partido de rugby? Leinster–Sale explicado · sáb 12 dic"] },
  { day: "2026-12-12", en: ["/news/leinster-sale-saturday-arrival-and-after-sol", "Leinster v Sale: when to arrive and after the match · Sat 12 Dec"], es: ["/es/noticias/leinster-sale-sabado-llegada-y-despues-sol", "Leinster–Sale: a qué hora llegar y después · sáb 12 dic"] },
  { day: "2026-12-12", en: ["/news/champions-cup-saturday-leinster-munster-sol", "Champions Cup Saturday: Leinster 18:30, Munster 21:00 · Sat 12 Dec"], es: ["/es/noticias/champions-cup-sabado-leinster-munster-sol", "Sábado de Champions Cup: Leinster 18:30 y Munster 21:00 · sáb 12 dic"] },
  { day: "2026-12-12", en: ["/news/leinster-sale-tonight-madrid-rugby-players-sol", "Play rugby in Madrid? Leinster v Sale tonight · Sat 12 Dec"], es: ["/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol", "¿Juegas al rugby en Madrid? Leinster–Sale esta noche · sáb 12 dic"] },
  { day: "2026-12-15", en: ["/news/zaragoza-barcelona-tuesday-night-sol", "Zaragoza v Barcelona · Tue 15 Dec"], es: ["/es/noticias/zaragoza-barcelona-martes-sol", "Zaragoza–Barcelona · mar 15 dic"] },
  { day: "2026-12-13", en: ["/news/crystal-palace-manchester-united-sunday-sol", "Crystal Palace v Man United · Sun 13 Dec"], es: ["/es/noticias/crystal-palace-manchester-united-domingo-sol", "Crystal Palace–Man United · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/ac-milan-napoli-serie-a-sunday-sol", "AC Milan v Napoli · Sun 13 Dec"], es: ["/es/noticias/ac-milan-napoli-serie-a-domingo-sol", "AC Milan–Napoli · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/nfl-week-14-sunday-plan-sol", "NFL Week 14 Sunday plan · Sun 13 Dec"], es: ["/es/noticias/nfl-semana-14-domingo-sol", "NFL semana 14, el domingo · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/chiefs-bengals-fans-meeting-point-sol", "Chiefs at Bengals: fans' meeting point · Sun 13 Dec"], es: ["/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol", "Bengals–Chiefs: punto de encuentro · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/nfl-week-14-late-games-sunday-sol", "NFL Week 14 late games 22:05/22:25 · Sun 13 Dec"], es: ["/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol", "NFL semana 14, partidos de la noche · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/nfl-week-14-first-nfl-sunday-guide-sol", "Your first NFL Sunday: newcomer's guide · Sun 13 Dec"], es: ["/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol", "Tu primer domingo de NFL: guía · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/eagles-colts-fans-meeting-point-sol", "Colts at Eagles: fans' meeting point · Sun 13 Dec"], es: ["/es/noticias/aficion-eagles-colts-punto-encuentro-sol", "Eagles–Colts: punto de encuentro · dom 13 dic"] },
  { day: "2026-12-13", en: ["/news/nfl-week-14-americans-in-madrid-sunday-sol", "Americans in Madrid: NFL Week 14 in Madrid time · Sun 13 Dec"], es: ["/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol", "Estadounidenses en Madrid: NFL semana 14 · dom 13 dic"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-copa-thursday-17-sol", "Real Madrid v Valencia Basket and the Copa · Thu 17 Dec"], es: ["/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol", "Real Madrid–Valencia Basket y Copa · jue 17 dic"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol", "Real Madrid v Valencia: a Spanish derby in the EuroLeague · Thu 17 Dec"], es: ["/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol", "Real Madrid–Valencia: duelo español en la Euroliga · jue 17 dic"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-after-game-arena-to-sol", "After Real Madrid v Valencia: from the arena back to Sol · Thu 17 Dec"], es: ["/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol", "Después del Real Madrid–Valencia: del pabellón a Sol · jue 17 dic"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-before-game-sol-to-arena", "Before Real Madrid v Valencia: meet at Sol, line 2 to Goya · Thu 17 Dec"], es: ["/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon", "Antes del Real Madrid–Valencia: quedada en Sol y línea 2 a Goya · jue 17 dic"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-visitors-thursday-night-sol", "Visiting Madrid on Thu 17 Dec? Real Madrid v Valencia near Sol"], es: ["/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol", "¿De visita en Madrid el jue 17 dic? Real Madrid–Valencia en Sol"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol", "By train from Valencia on Thu 17 Dec: station to Sol"], es: ["/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol", "En tren desde Valencia el jue 17 dic: de la estación a Sol"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-tonight-last-minute-plan-sol", "Tonight: Real Madrid v Valencia 20:45, last-minute plan near Sol"], es: ["/es/noticias/real-madrid-valencia-basket-hoy-plan-ultima-hora-sol", "Hoy: Real Madrid–Valencia 20:45, plan de última hora en Sol"] },
  { day: "2026-12-17", en: ["/news/real-madrid-valencia-basket-staying-the-night-in-madrid-sol", "Staying the night in Madrid? Real Madrid v Valencia, the rest of Thursday near Sol"], es: ["/es/noticias/real-madrid-valencia-basket-quedarse-a-dormir-en-madrid-sol", "¿Te quedas a dormir en Madrid? Real Madrid–Valencia, el resto del jueves en Sol"] },
  { day: "2026-12-20", en: ["/news/nfl-week-15-sunday-plan-sol", "NFL Week 15 Sunday plan · Sun 20 Dec"], es: ["/es/noticias/nfl-semana-15-domingo-sol", "NFL semana 15, el domingo · dom 20 dic"] },
  { day: "2026-12-20", en: ["/news/nfl-week-15-saturday-night-double-sol", "NFL Week 15 Saturday night: 23:00 and 02:20 · Sat 19 Dec"], es: ["/es/noticias/nfl-semana-15-noche-del-sabado-sol", "NFL semana 15, sábado noche: 23:00 y 02:20 · sáb 19 dic"] },
  { day: "2027-01-06", en: ["/news/christmas-lights-plans-near-sol", "Christmas lights at Sol: plans near Espoz y Mina 7"], es: ["/es/noticias/planes-luces-navidad-junto-sol", "Luces de Navidad en Sol: planes junto a Espoz y Mina 7"] },
  { day: "2026-12-31", en: ["/news/tardeo-and-drinks-near-sol", "Tardeo and drinks near Puerta del Sol"], es: ["/es/noticias/tardeo-y-copas-junto-sol", "Tardeo y copas junto a la Puerta del Sol"] },
  { day: "2026-12-21", en: ["/news/weekend-matches-18-21-december-sol", "Weekend matches 18–21 December near Sol"], es: ["/es/noticias/partidos-finde-18-21-diciembre-sol", "Partidos del finde 18–21 diciembre en Sol"] },
  { day: "2027-01-05", en: ["/news/copa-del-rey-octavos-january-2027-sol", "Copa del Rey round of 16, 5–7 Jan 2027: watch near Sol"], es: ["/es/noticias/copa-del-rey-octavos-enero-2027-sol", "Copa del Rey octavos 5–7 ene 2027: verlos junto a Sol"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-fans-meeting-point-sol", "Olympiacos fans in Madrid: Real Madrid v Olympiacos, Thu 7 Jan 20:45, meeting point near Sol"], es: ["/es/noticias/real-madrid-olympiacos-punto-encuentro-sol", "Afición del Olympiacos en Madrid: Real Madrid–Olympiacos, jue 7 ene 20:45, punto de encuentro en Sol"] },
  { day: "2026-12-20", en: ["/news/nfl-week-15-late-games-sunday-sol", "NFL Week 15 late games 22:05 & 22:25 near Sol · Sun 20 Dec"], es: ["/es/noticias/nfl-semana-15-partidos-noche-domingo-sol", "NFL semana 15, partidos de la noche 22:05 y 22:25 en Sol · dom 20 dic"] },
  { day: "2026-12-20", en: ["/news/nfl-week-15-americans-in-madrid-sol", "Americans in Madrid: NFL Week 15 near Sol · Sat 19 & Sun 20 Dec"], es: ["/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol", "Estadounidenses en Madrid: NFL semana 15 en Sol · sáb 19 y dom 20 dic"] },
  { day: "2026-12-20", en: ["/news/nfl-week-15-tonight-weekend-plan-sol", "NFL Week 15 tonight & tomorrow near Sol · Sat 19 & Sun 20 Dec"], es: ["/es/noticias/nfl-semana-15-hoy-y-manana-sol", "NFL semana 15 hoy y mañana en Sol · sáb 19 y dom 20 dic"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-sol-to-arena-metro", "Sol to Movistar Arena (Metro L2): Real Madrid v Olympiacos · Thu 7 Jan 20:45"], es: ["/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro", "Sol al Movistar Arena (Metro L2): Real Madrid–Olympiacos · jue 7 ene 20:45"] },
  { day: "2027-01-10", en: ["/news/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol","Pau, Toulouse and Bordeaux: Champions Cup 9–10 January"], es: ["/es/noticias/champions-cup-jornada-3-clubes-franceses-pau-toulouse-bordeaux-sol","Pau, Toulouse y Bordeaux: Champions Cup 9–10 de enero"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-greek-residents-madrid-sol","Greek residents in Madrid: Real Madrid v Olympiacos, 7 January"], es: ["/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol","Residentes griegos en Madrid: Real Madrid–Olympiacos, 7 de enero"] },
  { day: "2027-01-05", en: ["/news/three-kings-eve-madrid-2027-alternative-evening-sol","Skipping the Three Kings parade? An evening near Sol on 5 January"], es: ["/es/noticias/noche-de-reyes-madrid-2027-plan-alternativo-sol","¿No vas a la Cabalgata? Una noche junto a Sol el 5 de enero"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-sunday-american-expats-madrid-sol","NFL Sunday 3 January for Americans in Madrid"], es: ["/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol","NFL del domingo 3 de enero para estadounidenses en Madrid"] },
  { day: "2027-01-02", en: ["/news/real-madrid-laguna-tenerife-discover-liga-endesa-sol","Discover Liga Endesa: Real Madrid v Laguna Tenerife"], es: ["/es/noticias/real-madrid-laguna-tenerife-descubre-liga-endesa-sol","Descubre la Liga Endesa: Real Madrid–Laguna Tenerife"] },
  { day: "2027-01-21", en: ["/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol","Maccabi Tel Aviv fans: Real Madrid v Maccabi, Thu 21 January near Sol"], es: ["/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol","Afición del Maccabi Tel Aviv: Real Madrid–Maccabi, jueves 21 de enero junto a Sol"] },
  { day: "2027-01-10", en: ["/news/real-madrid-girona-basketball-sunday-meeting-point-sol","Real Madrid v Girona: Sunday 10 January at 19:00 near Sol"], es: ["/es/noticias/real-madrid-girona-baloncesto-punto-encuentro-domingo-sol","Real Madrid–Girona: domingo 10 de enero a las 19:00 junto a Sol"] },
  { day: "2027-01-10", en: ["/news/bordeaux-munster-champions-cup-sunday-rugby-scoring-guide-sol","Bordeaux v Munster on Sunday: a guide to understanding rugby"], es: ["/es/noticias/bordeaux-munster-champions-cup-domingo-entender-rugby-sol","Bordeaux–Munster del domingo: guía para entender el rugby"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-discover-euroleague-first-time-sol","Discover the EuroLeague with Real Madrid v Olympiacos"], es: ["/es/noticias/real-madrid-olympiacos-descubre-euroliga-primera-vez-sol","Descubre la Euroliga con el Real Madrid–Olympiacos"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-watching-solo-weekend-sol","Watching NFL Week 17 on your own? Saturday and Sunday near Sol"], es: ["/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol","¿Ves solo la semana 17 de la NFL? Sábado y domingo junto a Sol"] },
  { day: "2027-01-02", en: ["/news/real-madrid-laguna-tenerife-new-year-saturday-arrival-plan-sol","Real Madrid v Laguna Tenerife: what time to arrive on Saturday 2 January"], es: ["/es/noticias/real-madrid-laguna-tenerife-plan-sabado-noche-ano-nuevo-sol","Real Madrid–Laguna Tenerife: a qué hora llegar el sábado 2 de enero"] },
  { day: "2027-01-14", en: ["/news/anadolu-efes-travelling-fans-madrid-trip-checklist-sol","Travelling from Türkiye for Real Madrid v Anadolu Efes: trip checklist"], es: ["/es/noticias/aficion-anadolu-efes-viaje-madrid-preparativos-sol","De viaje desde Turquía para el Real Madrid–Anadolu Efes: preparativos"] },
  { day: "2027-01-05", en: ["/news/three-kings-madrid-2027-traditions-adult-visitors-sol","Three Kings 2027: the traditions behind the parade"], es: ["/es/noticias/cabalgata-reyes-madrid-2027-tradiciones-visitantes-sol","Reyes 2027: las tradiciones que hay detrás de la cabalgata"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-sunday-for-football-fans-sol","NFL Week 17 for football fans: Sunday 3 January"], es: ["/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol","NFL semana 17 para aficionados al fútbol: domingo 3 de enero"] },
  { day: "2027-01-02", en: ["/news/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol","Real Madrid v Laguna Tenerife: the tactics to watch for"], es: ["/es/noticias/real-madrid-laguna-tenerife-tactica-cuarto-a-cuarto-sol","Real Madrid–Laguna Tenerife: la táctica en la que fijarse"] },
  { day: "2027-01-14", en: ["/news/real-madrid-anadolu-efes-turkish-residents-students-sol","Turkish fans living in Madrid: Real Madrid v Anadolu Efes, Thu 14 Jan"], es: ["/es/noticias/real-madrid-anadolu-efes-turcos-residentes-estudiantes-sol","Aficionados turcos en Madrid: Real Madrid–Anadolu Efes, jue 14 ene"] },
  { day: "2027-01-05", en: ["/news/three-kings-parade-madrid-2027-after-parade-sol","Three Kings parade, Tue 5 Jan: meet near Sol afterwards"], es: ["/es/noticias/cabalgata-reyes-madrid-2027-despues-sol","Cabalgata de Reyes, mar 5 ene: quedad después junto a Sol"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-sunday-mixed-fans-groups-sol","NFL Sun 3 Jan: guide for friends supporting different teams"], es: ["/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol","NFL dom 3 ene: guía para amigos de distintos equipos"] },
  { day: "2027-01-02", en: ["/news/laguna-tenerife-fans-madrid-real-madrid-acb-sol","Laguna Tenerife fans in Madrid: Sat 2 Jan near Sol"], es: ["/es/noticias/aficion-laguna-tenerife-madrid-real-madrid-acb-sol","Afición del Laguna Tenerife en Madrid: sáb 2 ene junto a Sol"] },
  { day: "2027-01-02", en: ["/news/real-madrid-laguna-tenerife-after-game-arena-to-sol", "After Real Madrid v Laguna Tenerife: from Movistar Arena to Sol"], es: ["/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol", "Después del Real Madrid–Laguna Tenerife: del Movistar Arena a Sol"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-saturday-beginners-guide-sol", "New to the NFL? Saturday 2 Jan beginners' guide near Sol"], es: ["/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol", "¿Nuevo en la NFL? Guía para principiantes del sábado 2 ene junto a Sol"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-split-group-greek-fans-sol", "Olympiacos fans with and without tickets: a plan for your whole group"], es: ["/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol", "Afición del Olympiacos con y sin entrada: un plan para todo el grupo"] },
  { day: "2027-01-10", en: ["/news/champions-cup-round-3-irish-rugby-weekend-sol", "Champions Cup 8–10 Jan: Irish rugby weekend near Sol"], es: ["/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol", "Champions Cup 8–10 ene: fin de semana de rugby irlandés junto a Sol"] },
  { day: "2027-01-02", en: ["/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol", "Real Madrid v Laguna Tenerife (Sat 2 Jan 2027, 21:00) · ACB basketball meeting point near Sol"], es: ["/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol", "Real Madrid–Laguna Tenerife (sáb 2 ene 2027, 21:00) · punto de encuentro ACB junto a Sol"] },
  { day: "2027-01-04", en: ["/news/nfl-week-17-eagles-49ers-late-sunday-sol", "NFL Week 17 Sun 3 Jan night near Sol: Eagles–49ers 22:25 & Broncos–Patriots 02:20"], es: ["/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol", "NFL semana 17 domingo 3 ene noche junto a Sol: Eagles–49ers 22:25 y Broncos–Patriots 02:20"] },
  { day: "2027-01-14", en: ["/news/real-madrid-anadolu-efes-sol-to-arena-metro", "Sol to Movistar Arena by Metro line 2 · Real Madrid v Anadolu Efes, Thu 14 Jan 2027"], es: ["/es/noticias/real-madrid-anadolu-efes-metro-sol-arena", "De Sol al Movistar Arena en Metro L2 · Real Madrid–Anadolu Efes, jue 14 ene 2027"] },
  { day: "2027-01-04", en: ["/news/nfl-week-17-saturday-night-full-schedule-sol", "NFL Week 17 full confirmed schedule & Sat 2 Jan night near Sol (1–5 Jan 2027)"], es: ["/es/noticias/nfl-semana-17-sabado-noche-horarios-sol", "NFL semana 17 con horarios confirmados y noche del sáb 2 ene junto a Sol"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-watch-live-sol-without-ticket", "Watch Real Madrid v Olympiacos live near Sol without a ticket · Thu 7 Jan 2027"], es: ["/es/noticias/real-madrid-olympiacos-ver-en-directo-sol", "Ver Real Madrid–Olympiacos en directo junto a Sol sin entrada · jue 7 ene 2027"] },
  { day: "2027-01-14", en: ["/news/real-madrid-anadolu-efes-fans-meeting-point-sol", "Anadolu Efes fans in Madrid: Real Madrid v Anadolu Efes · Thu 14 Jan 2027 (20:45)"], es: ["/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol", "Afición del Anadolu Efes en Madrid: Real Madrid–Anadolu Efes · jue 14 ene 2027 (20:45)"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-early-sunday-games-19h-sol", "NFL Week 17 Sun 3 Jan at 19:00 near Sol: eight confirmed early games"], es: ["/es/noticias/nfl-semana-17-partidos-domingo-19h-sol", "NFL semana 17 dom 3 ene a las 19:00 en Sol: ocho partidos confirmados"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-after-the-game-sol", "After Real Madrid v Olympiacos near Sol · Thu 7 Jan 20:45"], es: ["/es/noticias/real-madrid-olympiacos-despues-del-partido-sol", "Después del Real Madrid–Olympiacos en Sol · jue 7 ene 20:45"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-lions-bears-late-games-sol", "NFL Week 17 late games near Sol: Raiders–Cardinals 22:05 & Lions–Bears 22:25"], es: ["/es/noticias/nfl-semana-17-lions-bears-noche-sol", "NFL semana 17 noche en Sol: Raiders–Cardinals 22:05 y Lions–Bears 22:25"] },
  { day: "2027-01-07", en: ["/news/real-madrid-olympiacos-pre-game-sol-thursday", "Real Madrid v Olympiacos pre-game near Sol · Thu 7 Jan 20:45"], es: ["/es/noticias/real-madrid-olympiacos-previa-jueves-sol", "Previa Real Madrid–Olympiacos en Sol · jue 7 ene 20:45"] },
  { day: "2027-01-03", en: ["/news/nfl-week-17-new-year-sunday-sol", "NFL Week 17 New Year's Sunday near Sol · Sun 3 Jan 2027"], es: ["/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol", "NFL semana 17, domingo de Año Nuevo en Sol · dom 3 ene 2027"] },
  { day: "2026-12-31", en: ["/news/new-years-eve-sol-practical-guide", "New Year's Eve near Sol: practical guide · Thu 31 Dec"], es: ["/es/noticias/nochevieja-sol-guia-practica", "Nochevieja junto a Sol: guía práctica · jue 31 dic"] },
  { day: "2027-01-27", en: ["/news/atletico-madrid-fenerbahce-fans-meeting-point-sol", "Atlético de Madrid v Fenerbahçe · Wed 27 Jan 2027 (21:00)"], es: ["/news/atletico-madrid-fenerbahce-fans-meeting-point-sol", "Atlético de Madrid–Fenerbahçe · mié 27 ene 2027 (21:00) (EN/TR)"] },
];

export function UpcomingNotes({ locale = "en" }: { locale?: "en" | "es" }) {
  const today = madridTodayYmd(agendaBuildNow());
  const items = NOTES.filter((n) => n.day >= today)
    .map((n) => {
      const pair = locale === "es" ? n.es : n.en;
      return pair ? { day: n.day, href: pair[0], label: pair[1] } : null;
    })
    .filter((x): x is { day: string; href: string; label: string } => Boolean(x));
  if (!items.length) return null;
  return (
    <section className="mb-12 max-w-2xl">
      <h2 className="font-serif text-xl font-bold text-cream">
        {locale === "es" ? "Próximas notas de partido" : "Upcoming match notes"}
      </h2>
      <div className="pub-rule my-3" />
      <ul className="space-y-1 text-sm sm:text-base" data-date-bound-wrap="">
        {items.map(({ day, href, label }) => (
          <li key={href} data-date-bound="" data-through-ymd={day}>
            <Link href={href} className="text-gold underline">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
