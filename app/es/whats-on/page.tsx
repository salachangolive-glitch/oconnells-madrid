import Link from "next/link";
import { WhatsOnEventsJsonLd } from "@/components/WhatsOnEventsJsonLd";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { PostMatchBanner } from "@/components/PostMatchBanner";
import { RugbyFinalsWeekendBanner } from "@/components/RugbyFinalsWeekendBanner";
import { RugbyHomeBanner } from "@/components/RugbyHomeBanner";
import { NflSunday15NovWhatsOn } from "@/components/NflSunday15NovWhatsOn";
import { FixtureList } from "@/components/FixtureList";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { DateBound } from "@/components/DateBound";
import { RECURRING } from "@/lib/fixtures";
import { ADDRESS, GBP_MAPS_CID_URL, MAPS_URL, SITE_NAME } from "@/lib/venue";
import { sat28Nov14NoticeActive } from "@/lib/hours-exceptions";

export const metadata = buildMetadata({
  title: "Agenda — Deportes en directo | O'Connell St Madrid",
  description:
    "Agenda de O'Connell St Madrid: deportes en directo confirmados con hora de Madrid. Fútbol primero, y baloncesto, rugby, Fórmula 1, tenis y más cuando aparecen como Confirmado.",
  path: "/es/whats-on",
  locale: "es",
});

export default function EsWhatsOnPage() {
  return (
    <PageShell locale="es" altLangHref="/whats-on">
      <PageHero
        eyebrow="Agenda"
        title={`Próximos 7 días en ${SITE_NAME}`}
        lead="Deporte en directo en nuestro pub irlandés cerca de Puerta del Sol. Todos los horarios están indicados en hora de Madrid. Los eventos marcados como ‘Confirmado’ tienen prevista su emisión en nuestras pantallas."
      />
      <p className="mb-8">
        <DirectionsButton locale="es" />
      </p>

      <PostMatchBanner locale="es" />
      {/* Nations Championship sáb 21 nov: bloque destacado, se oculta solo después del 21 nov (Madrid). */}
      <RugbyHomeBanner locale="es" />
      <RugbyFinalsWeekendBanner locale="es" />
      {/* España–Chile rugby (ferugby.es 31 ago 2026: sáb 14 nov 17:00 h, Butarque). */}
      <DateBound throughYmd="2026-11-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          World Rugby Nations Cup: España–Chile, sábado 14 de noviembre, 17:00 (Estadio Ontime Butarque, Leganés), en directo cerca de Sol. Aficionados chilenos: punto de encuentro junto a Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Nations Championship de rugby: Irlanda–Fiyi, sábado 14 de noviembre, 21:10 hora de Madrid (Aviva Stadium, Dublín), en directo cerca de Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Bryan Adams «Roll with the Punches» en el Movistar Arena, martes 10 de noviembre, 20:30: queda en O&apos;Connell St, cerca de Sol, antes o después del concierto.
        </p>
      </DateBound>
      {/* Getafe–Brighton + Real Madrid–Crvena Zvezda, artículos para la afición visitante (orden del dueño 4 nov 2026 vía DG; uefa.com / euroleague.net): build-time date gates. */}
      <DateBound throughYmd="2026-11-05">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          UEFA Conference League: Getafe–Brighton, jueves 5 de noviembre, 21:00 (Coliseum, Getafe), en directo en pantalla grande cerca de Sol. Abrimos a las 18:00.{" "}
          <Link href="/es/noticias/getafe-brighton-jueves-sol" className="text-gold underline">
            Getafe–Brighton en Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-12">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Euroliga: Real Madrid–Crvena Zvezda, jueves 12 de noviembre, 21:00 (Movistar Arena), en directo cerca de Sol.{" "}
          <Link href="/es/noticias/real-madrid-crvena-zvezda-jueves-sol" className="text-gold underline">
            Real Madrid–Crvena Zvezda en Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Euroliga: Panathinaikos–FC Barcelona, viernes 13 de noviembre, 20:15, en directo cerca de Sol.
        </p>
      </DateBound>
      {/* Serbia–Alemania, Liga de Naciones (match.uefa.com id 2047887, 19:45Z = 20:45 CET; DFB 20:45 +0100; orden dueño 12 nov 14:58): puerta por fecha de build. */}
      <DateBound throughYmd="2026-11-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Liga de Naciones: Serbia–Alemania, viernes 13 de noviembre, 20:45 (Belgrado), en directo cerca de Sol. Aficionados alemanes y serbios en Madrid, junto a Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-15">
        <NflSunday15NovWhatsOn locale="es" />
      </DateBound>
      {/* España–Inglaterra, Liga de Naciones; Radar file verificado UEFA; en La 1. Apertura dominical 16:00–03:00. */}
      <DateBound throughYmd="2026-11-15">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Liga de Naciones: España–Inglaterra, domingo 15 de noviembre, 20:45 (Riyadh Air Metropolitano), en La 1, en directo en pantalla grande cerca de Sol. Los domingos desde las 16:00, abierto hasta las 03:00. Aficionados ingleses: punto de encuentro junto a Sol. Sin reservas: por orden de llegada.{" "}
          <Link href="/es/noticias/espana-inglaterra-domingo-sol" className="text-gold underline">
            España–Inglaterra: domingo de fútbol en Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-22">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Premier League: Liverpool–Manchester United, domingo 22 de noviembre, 17:30 (Anfield), en directo junto a Sol. Los domingos abrimos a las 16:00.{" "}
          <Link href="/es/noticias/liverpool-manchester-united-domingo-sol" className="text-gold underline">
            Liverpool–Man United: domingo de Premier junto a Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-24">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Real Madrid–PSV, martes 24 de noviembre, 21:00</strong> (Bernabéu). Punto de encuentro en O&apos;Connell St, Espoz y Mina 7 — a menos de un minuto de Sol. Entrada por orden de llegada.{" "}
          <Link href="/es/noticias/real-madrid-psv-martes-sol" className="text-gold underline">
            Guía Real Madrid–PSV
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-23">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Tokio Hotel en el Palacio Vistalegre, lunes 23 de noviembre, su única fecha en España: queda en O&apos;Connell St, cerca de Sol, antes o después del concierto.{" "}
          <Link href="/news/tokio-hotel-madrid-gig-night-sol" className="text-gold underline">
            Noche de concierto Tokio Hotel junto a Sol
          </Link>
        </p>
      </DateBound>
      {/* Atlético–Real Betis, LaLiga J15 (laliga.com 2026-12-06T20:00Z = 21:00 Madrid, Metropolitano): build-time date gate. */}
      <DateBound throughYmd="2026-12-06">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga: Atlético de Madrid–Real Betis, domingo 6 de diciembre, 21:00</strong> (Riyadh Air Metropolitano). Béticos que suben desde Sevilla: quedad junto a Sol antes del partido y volved después del pitido final — en directo en nuestras pantallas en Dubliners, O&apos;Connell&apos;s, O&apos;Reilly&apos;s y Four Corner. Los domingos abrimos desde las 16:00. Por orden de llegada.{" "}
          <a
            href={GBP_MAPS_CID_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Cómo llegar
          </a>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, lunes 7 de diciembre:</strong> Sevilla–Málaga a las 21:00 (Ramón Sánchez-Pizjuán), en directo en nuestras pantallas en O&apos;Connell St, Espoz y Mina 7, junto a Sol. Por orden de llegada.{" "}
          <Link href="/es/noticias/sevilla-malaga-lunes-sol" className="text-gold underline">
            Sevilla–Málaga: guía del lunes en Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-11">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, viernes 11 de diciembre:</strong> Elche–Sevilla a las 21:00 (Estadio Martínez Valero), en directo en nuestras pantallas en O&apos;Connell St, Espoz y Mina 7, junto a Sol. Abrimos desde las 16:00.{" "}
          <Link href="/es/noticias/elche-sevilla-viernes-sol" className="text-gold underline">
            Elche–Sevilla: guía del viernes en Sol
          </Link>
        </p>
      </DateBound>
      {/* Euroliga Paris Basketball–Real Madrid: E2026 partido 154, 19:45Z = 20:45 Madrid (jue 10 dic). Artículo 8 dic 2026. */}
      <DateBound throughYmd="2026-12-09">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, jueves 10 de diciembre:</strong> Paris Basketball–Real Madrid a las 20:45 (Adidas Arena, París), en directo en nuestras pantallas en O&apos;Connell St. Abrimos a las 18:00.{" "}
          <Link href="/es/noticias/paris-real-madrid-baloncesto-jueves-sol" className="text-gold underline">
            Paris–Real Madrid: el jueves junto a Sol
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-basketball-thursday-night-sol" hrefLang="en" className="text-gold underline">
            Paris v Real Madrid (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-plan-tarde-jueves-sol" className="text-gold underline">
            Plan del jueves: 18:00, chupitos a 1 € y salto a las 20:45
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-thursday-evening-plan-sol" hrefLang="en" className="text-gold underline">
            Thursday plan (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol" className="text-gold underline">
            Punto de encuentro madridista
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-madridistas-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Real Madrid fans' meeting point (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol" className="text-gold underline">
            Después del partido: el jueves por la noche en Sol
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-after-the-game-thursday-night-sol" hrefLang="en" className="text-gold underline">
            After the game (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol" className="text-gold underline">
            Esta noche: tu primera Euroliga en Sol
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-tonight-first-euroleague-night-sol" hrefLang="en" className="text-gold underline">
            First EuroLeague night (English)
          </Link>
        </p>
      </DateBound>
      {/* Leinster–Sale Sharks, Champions Cup J2: epcrugby.com 293332, 17:30Z = 18:30 Madrid. Artículo 8 dic 2026. */}
      <DateBound throughYmd="2026-12-12">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Rugby, Champions Cup, sábado 12 de diciembre:</strong> Leinster–Sale Sharks a las 18:30 hora de Madrid (Laya Arena, Dublín). Punto de encuentro en Espoz y Mina 7 desde las 16:00, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/leinster-sale-champions-cup-sabado-sol" className="text-gold underline">
            Leinster–Sale: sábado de rugby irlandés en Sol
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-champions-cup-saturday-sol" hrefLang="en" className="text-gold underline">
            Leinster v Sale (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/sabado-12-diciembre-rugby-premier-sol" className="text-gold underline">
            El sábado hora a hora: rugby y Premier
          </Link>
          {" · "}
          <Link href="/news/saturday-12-december-rugby-premier-league-sol" hrefLang="en" className="text-gold underline">
            Saturday hour by hour: rugby and Premier League (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol" className="text-gold underline">
            Afición de Sale Sharks: punto de encuentro en Sol
          </Link>
          {" · "}
          <Link href="/news/sale-sharks-fans-madrid-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Sale Sharks fans (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-primer-partido-rugby-guia-sol" className="text-gold underline">
            ¿Primer partido de rugby? Leinster–Sale explicado
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-first-rugby-match-guide-sol" hrefLang="en" className="text-gold underline">
            First rugby match (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-sabado-llegada-y-despues-sol" className="text-gold underline">
            Sábado: a qué hora llegar y después del partido
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-saturday-arrival-and-after-sol" hrefLang="en" className="text-gold underline">
            When to arrive and after (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/champions-cup-sabado-leinster-munster-sol" className="text-gold underline">
            Sábado de Champions Cup: Leinster 18:30 y Munster 21:00
          </Link>
          {" · "}
          <Link href="/news/champions-cup-saturday-leinster-munster-sol" hrefLang="en" className="text-gold underline">
            Champions Cup Saturday (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol" className="text-gold underline">
            ¿Juegas al rugby en Madrid? Leinster–Sale esta noche
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-tonight-madrid-rugby-players-sol" hrefLang="en" className="text-gold underline">
            Rugby players in Madrid (English)
          </Link>
        </p>
      </DateBound>
      {/* NFL semana 14 domingo: nfl.com week-14 — 19:00, 22:05, 22:25 Madrid. SNF 02:20 lun no se promete entero (cierre dom 03:00). Artículo 8 dic 2026. */}
      <DateBound throughYmd="2026-12-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL semana 14, domingo 13 de diciembre:</strong> 19:00 primera franja con Bengals–Chiefs, 22:05 Raiders–Chargers, 22:25 Seahawks–Giants y 49ers–Rams (hora de Madrid). Abrimos de 16:00 a 03:00, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/nfl-semana-14-domingo-sol" className="text-gold underline">
            NFL semana 14: el plan del domingo en Sol
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-sunday-plan-sol" hrefLang="en" className="text-gold underline">
            NFL Week 14 (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol" className="text-gold underline">
            Afición de Chiefs y Bengals: punto de encuentro
          </Link>
          {" · "}
          <Link href="/news/chiefs-bengals-fans-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Chiefs and Bengals fans (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol" className="text-gold underline">
            Partidos de la noche 22:05 y 22:25: punto de encuentro
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-late-games-sunday-sol" hrefLang="en" className="text-gold underline">
            Late games (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol" className="text-gold underline">
            Tu primer domingo de NFL: guía para recién llegados
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-first-nfl-sunday-guide-sol" hrefLang="en" className="text-gold underline">
            First NFL Sunday (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-eagles-colts-punto-encuentro-sol" className="text-gold underline">
            Afición de Eagles y Colts: punto de encuentro
          </Link>
          {" · "}
          <Link href="/news/eagles-colts-fans-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Eagles and Colts fans (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol" className="text-gold underline">
            Estadounidenses en Madrid: el domingo de NFL en hora de Madrid
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-americans-in-madrid-sunday-sol" hrefLang="en" className="text-gold underline">
            Americans in Madrid (English)
          </Link>
        </p>
      </DateBound>
      {/* NFL Week 16 (Christmas week): nfl.com by-week/week-16 read 16 Dec 2026 ~10:20 Madrid, ET+6. Sat 26 22:30 Bengals at Colts, Sun 27 02:00 Commanders at Vikings (Sat close 03:30), Sun 27 19:00 x6, 22:05, 22:25. Fri 25 games only as already listed in lib/fixtures (DG decides 24/25 Dec hours). Not announced (kick-off <60 min before close or hours not fixed): Texans-Eagles Fri 02:15, Rams-Seahawks Sat 02:15, SNF Mon 02:20, MNF Tue 02:15. Article 16 Dec 2026 (T-9). */}
      <DateBound throughYmd="2026-12-27">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL semana 16, domingo 27 de diciembre:</strong> seis partidos a las 19:00, 22:05 Raiders–Titans y 22:25 Chiefs–49ers (hora de Madrid). Punto de encuentro junto a Sol, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/nfl-semana-16-navidad-en-madrid-sol" className="text-gold underline">
            NFL semana 16: Navidad en Madrid
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-finde-tras-navidad-sol" className="text-gold underline">
            Fin de semana tras Navidad: sáb 26 y dom 27 dic
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-domingo-27-diciembre-sol" className="text-gold underline">
            Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol" className="text-gold underline">
            Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-domingo-llegada-plan-sol" className="text-gold underline">
            NFL dom 27 dic junto a Sol: llegada y plan (19:00 a 49ers–Chiefs 22:25)
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol" className="text-gold underline">
            Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-christmas-in-madrid-sol" hrefLang="en" className="text-gold underline">
            NFL Week 16 (English)
          </Link>
        </p>
      </DateBound>
      {/* NFL semana 17 (domingo de Año Nuevo 3 ene 2027): nfl.com by-week/week-17 verificado 18 dic 2026, ET+6. Siete partidos 19:00, Cardinals-Raiders 22:05, Bears-Lions 22:25. Abierto 16:00-03:00. Sin partidos TBD ni madrugadas 02:15/02:20. */}
      <DateBound throughYmd="2027-01-03">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL semana 17, domingo de Año Nuevo 3 de enero:</strong> ocho partidos a las 19:00 con Cowboys–Giants y Dolphins–Bills, 22:05 Cardinals–Raiders y 22:25 Bears–Lions y 49ers–Eagles (hora de Madrid). Punto de encuentro a menos de un minuto de Sol, abierto de 16:00 a 03:00, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol" className="text-gold underline">
            NFL semana 17: domingo de Año Nuevo en Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-partidos-domingo-19h-sol" className="text-gold underline">
            Franja de las 19:00: ocho partidos confirmados
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-sabado-noche-horarios-sol" className="text-gold underline">
            Horarios confirmados y noche del sáb 2 ene
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol" className="text-gold underline">
            NFL del domingo 3 de enero para estadounidenses en Madrid
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol" className="text-gold underline">
            NFL semana 17 para aficionados al fútbol: domingo 3 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol" className="text-gold underline">
            ¿Ves solo la semana 17 de la NFL? Sábado y domingo junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-rivalidades-division-fin-de-semana-sol" className="text-gold underline">
            NFL semana 17: las rivalidades de división de este fin de semana
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-domingo-defensa-equipos-especiales-guia-sol" className="text-gold underline">
            NFL semana 17 el domingo: fíjate en la defensa y los equipos especiales
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol" className="text-gold underline">
            NFL dom 3 ene: guía para amigos de distintos equipos
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol" className="text-gold underline">
            ¿Nuevo en la NFL? Guía para principiantes del sábado 2 ene junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol" className="text-gold underline">
            Domingo 3 ene noche: Eagles–49ers 22:25 y Broncos–Patriots 02:20
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-lions-bears-noche-sol" className="text-gold underline">
            Franja nocturna: Raiders–Cardinals 22:05 y Lions–Bears 22:25
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-new-year-sunday-sol" className="text-gold underline">
            NFL Week 17 (English)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–Dubai Basketball, Euroliga J20: E2026 partido 195, 21:00 Madrid (DG 23 nov). Artículo 8 dic 2026 (T-21). */}
      <DateBound throughYmd="2026-12-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, martes 29 de diciembre:</strong> Real Madrid–Dubai Basketball a las 21:00 (Movistar Arena). Punto de encuentro junto a Sol desde las 18:00, antes y después del partido — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol" className="text-gold underline">
            Real Madrid–Dubai: punto de encuentro en Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-basketball-fans-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Real Madrid v Dubai (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol" className="text-gold underline">
            Semana de Navidad: el Real Madrid–Dubai en Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-basketball-christmas-week-sol" hrefLang="en" className="text-gold underline">
            Christmas week (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol" className="text-gold underline">
            ¿Primera Euroliga? El Real Madrid–Dubai explicado
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-first-euroleague-game-guide-sol" hrefLang="en" className="text-gold underline">
            First EuroLeague game (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol" className="text-gold underline">
            21:00 en Madrid, medianoche en Dubái: el horario
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol" hrefLang="en" className="text-gold underline">
            Madrid and Dubai times (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol" className="text-gold underline">
            Organiza el plan del martes 29 dic en Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-movistar-arena-a-sol-metro" className="text-gold underline">
            De Movistar Arena a Sol en Metro línea 2
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-previa-hora-llegada-sol" className="text-gold underline">
            Previa y a qué hora llegar (mar 29 dic)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-ver-sin-entrada-sol" className="text-gold underline">
            Ver en directo sin entrada junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-despues-del-partido-sol" className="text-gold underline">
            Después del partido junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-plan-noche-centro-sol" className="text-gold underline">
            Plan de noche desde hoteles junto a Sol (mar 29 dic)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-aficionados-visitantes-sol" className="text-gold underline">
            Guía para aficionados visitantes de Dubai Basketball (mar 29 dic)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-manana-estudiantes-internacionales-sol" className="text-gold underline">
            Mañana: Real Madrid–Dubai para estudiantes internacionales
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-pronosticos-entre-amigos-sol" className="text-gold underline">
            Mañana: pronósticos entre amigos para el Real Madrid–Dubai
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-esta-noche-plan-en-pareja-sol" className="text-gold underline">
            Esta noche: Real Madrid–Dubai, un plan en pareja
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-llegar-con-partido-empezado-sol" className="text-gold underline">
            Real Madrid–Dubai: cómo ponerte al día si llegas con el partido empezado
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-ver-solo-martes-sol" className="text-gold underline">
            ¿Vienes por tu cuenta? Guía del Real Madrid–Dubai (mar 29 dic)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-tres-dias-guia-partido-sol" className="text-gold underline">
            A 3 días: guía práctica del martes 29 dic junto a Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol" hrefLang="en" className="text-gold underline">
            Plan ahead (English)
          </Link>
        </p>
      </DateBound>
      {/* Premier jornada 18 mié 30 dic 2026: ESPN eng.1 scoreboard 20261230 (lectura 22 dic 2026). Hasta mié 30; mar 29 fuera de agenda daily 30 dic 2026. */}
      <DateBound fromYmd="2026-12-30" throughYmd="2026-12-30">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Premier League jornada 18:</strong> miércoles 30 de diciembre — siete partidos de tarde-noche a las 20:30 y 21:15 hora de Madrid, en directo en nuestras pantallas desde las 18:00 en Espoz y Mina 7.{" "}
          <Link href="/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol" className="text-gold underline">
            Premier jornada 18: mié 30 dic en Sol
          </Link>
          {" · "}
          <Link href="/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol" hrefLang="en" className="text-gold underline">
            Premier MW18 (English)
          </Link>
        </p>
      </DateBound>
      {/* Copa del Rey octavos 5–7 ene 2027: rfef.es octavos (lectura 22 dic 2026). Hasta jue 7 ene; Antequera 16:30 mié 6 fuera (antes de apertura). */}
      <DateBound throughYmd="2027-01-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Copa del Rey octavos de final:</strong> eliminatorias 5–7 de enero de 2027 — punto de encuentro junto a Sol, horario publicado, en directo en nuestras pantallas a la hora RFEF.{" "}
          <Link href="/es/noticias/copa-del-rey-octavos-enero-2027-sol" className="text-gold underline">
            Copa octavos: 5–7 ene junto a Sol
          </Link>
          {" · "}
          <Link href="/news/copa-del-rey-octavos-january-2027-sol" hrefLang="en" className="text-gold underline">
            Copa round of 16 (English)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–Laguna Tenerife, Liga Endesa ACB J16: sáb 2 ene 2027 21:00 Madrid, Movistar Arena (Radar 24 dic 2026). Artículo 26 dic 2026 (T-7). */}
      <DateBound throughYmd="2027-01-02">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Liga Endesa ACB, sábado 2 de enero de 2027:</strong> Real Madrid–Laguna Tenerife a las 21:00 (Movistar Arena). Punto de encuentro junto a Sol desde las 16:00, antes y después del partido — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-tactica-cuarto-a-cuarto-sol" className="text-gold underline">
            Real Madrid–Laguna Tenerife: la táctica en la que fijarse
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-plan-sabado-noche-ano-nuevo-sol" className="text-gold underline">
            Real Madrid–Laguna Tenerife: a qué hora llegar el sábado 2 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-intercambio-idiomas-vocabulario-baloncesto-sol" className="text-gold underline">
            Real Madrid–Laguna Tenerife: practica inglés y español viendo el partido
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-hoy-plan-improvisado-sabado-visitantes-sol" className="text-gold underline">
            Hoy junto a Sol: plan improvisado para el Real Madrid–Laguna Tenerife
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-descubre-liga-endesa-sol" className="text-gold underline">
            Descubre la Liga Endesa: Real Madrid–Laguna Tenerife
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-laguna-tenerife-madrid-real-madrid-acb-sol" className="text-gold underline">
            Afición del Laguna Tenerife en Madrid: sáb 2 ene junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-despues-partido-sol" className="text-gold underline">
            Después del Real Madrid–Laguna Tenerife: del Movistar Arena a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol" className="text-gold underline">
            Real Madrid–Laguna Tenerife: punto de encuentro junto a Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Real Madrid v Laguna Tenerife (English)
          </Link>
        </p>
      </DateBound>
      {/* Champions Cup rugby round 3: 8–10 Jan 2027 (Radar 27 Dec 2026, EPCR). Article 27 Dec 2026 (T-12). */}
      <DateBound throughYmd="2027-01-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Rugby Champions Cup, 8–10 de enero de 2027:</strong> Glasgow–Leicester vie 21:00; Leinster–Pau sáb 18:30; Connacht–Toulouse sáb 21:00; Bordeaux–Munster dom 16:15. Punto de encuentro del rugby irlandés junto a Sol — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/champions-cup-jornada-3-clubes-franceses-pau-toulouse-bordeaux-sol" className="text-gold underline">
            Pau, Toulouse y Bordeaux: Champions Cup 9–10 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/bordeaux-munster-champions-cup-domingo-entender-rugby-sol" className="text-gold underline">
            Bordeaux–Munster del domingo: guía para entender el rugby
          </Link>
          {" · "}
          <Link href="/es/noticias/glasgow-leicester-champions-cup-aficion-escocesa-inglesa-rugby-sol" className="text-gold underline">
            Glasgow–Leicester: afición escocesa e inglesa de rugby, viernes 8 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-pau-champions-cup-sabado-meles-touches-rucks-sol" className="text-gold underline">
            Leinster–Pau el sábado: cómo entender las melés, las touches y los rucks
          </Link>
          {" · "}
          <Link href="/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol" className="text-gold underline">
            Champions Cup 8–10 ene: fin de semana de rugby irlandés junto a Sol
          </Link>
          {" · "}
          <Link href="/news/champions-cup-round-3-irish-rugby-weekend-sol" hrefLang="en" className="text-gold underline">
            Champions Cup (English)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v FIATC Girona, Liga Endesa R17: Sun 10 Jan 2027 19:00 Madrid, Movistar Arena (Radar 31 Dec 2026; moved from 12:30). */}
      <DateBound throughYmd="2027-01-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Liga Endesa, domingo 10 de enero de 2027:</strong> Real Madrid–FIATC Girona a las 19:00 (Movistar Arena). Punto de encuentro para aficionados junto a Sol desde las 16:00 — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-girona-domingo-dos-deportes-rugby-baloncesto-sol" className="text-gold underline">
            Domingo 10 de enero: rugby con Bordeaux–Munster y baloncesto con Real Madrid–Girona
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-girona-baloncesto-punto-encuentro-domingo-sol" className="text-gold underline">
            Real Madrid–Girona: domingo 10 de enero a las 19:00 junto a Sol
          </Link>
        </p>
      </DateBound>
      {/* Cabalgata de Reyes: Tue 5 Jan 2027 from 18:00 (Radar 27 Dec 2026, esmadrid). Article 28 Dec 2026 (T-8). */}
      <DateBound throughYmd="2027-01-05">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Cabalgata de Reyes, martes 5 de enero de 2027:</strong> desde las 18:00, de la Castellana a Cibeles. Después, punto de encuentro para visitantes adultos junto a Sol.{" "}
          <Link href="/es/noticias/noche-de-reyes-madrid-2027-plan-alternativo-sol" className="text-gold underline">
            ¿No vas a la Cabalgata? Una noche junto a Sol el 5 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/cabalgata-reyes-madrid-2027-tradiciones-visitantes-sol" className="text-gold underline">
            Reyes 2027: las tradiciones que hay detrás de la cabalgata
          </Link>
          {" · "}
          <Link href="/es/noticias/cabalgata-reyes-madrid-2027-despues-sol" className="text-gold underline">
            Cabalgata de Reyes, mar 5 ene: quedad después junto a Sol
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–Anadolu Efes, Euroliga J23: E2026 partido 224, jue 14 ene 2027 20:45 Madrid, hora confirmada, Movistar Arena (Radar 24 dic 2026). Artículo 24 dic 2026 (T-21), afición visitante del Anadolu Efes. */}
      <DateBound throughYmd="2027-01-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, jueves 14 de enero de 2027:</strong> Real Madrid–Anadolu Efes a las 20:45 (Movistar Arena). Punto de encuentro junto a Sol desde las 18:00, antes del partido o para verlo con nosotros — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/aficion-anadolu-efes-viaje-madrid-preparativos-sol" className="text-gold underline">
            De viaje desde Turquía para el Real Madrid–Anadolu Efes: preparativos
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-anadolu-efes-turcos-residentes-estudiantes-sol" className="text-gold underline">
            Aficionados turcos en Madrid: Real Madrid–Anadolu Efes, jue 14 ene
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-anadolu-efes-guia-posiciones-baloncesto-sol" className="text-gold underline">
            Real Madrid–Anadolu Efes: guía de las posiciones del baloncesto
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol" className="text-gold underline">
            Afición del Anadolu Efes en Madrid: punto de encuentro en Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-anadolu-efes-metro-sol-arena" className="text-gold underline">
            De Sol al Movistar Arena en Metro línea 2
          </Link>
          {" · "}
          <Link href="/news/real-madrid-anadolu-efes-fans-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Anadolu Efes fans (English)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–LASK, UEFA Champions League fase liga J7: partido UEFA 2049661, mar 19 ene 2027 20:00Z = 21:00 CET (recomprobado 25 dic 2026). Ya está en lib/fixtures.ts; fuera de la ventana de la lista de What's On hasta primeros de enero, por eso se anota aquí. */}
      <DateBound throughYmd="2027-01-19">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Champions League, martes 19 de enero de 2027:</strong> Real Madrid–LASK a las 21:00 (Bernabéu). Punto de encuentro de la afición del LASK junto a Sol desde las 18:00, antes del partido o para verlo con nosotros — en directo en nuestras pantallas.{" "}
          <Link href="/news/lask-fans-madrid-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Afición del LASK en Madrid (English)
          </Link>
          {" · "}
          <Link href="/de/real-madrid-lask-treffpunkt-sol" hrefLang="de" className="text-gold underline">
            LASK-Fans (Deutsch)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–Maccabi Tel Aviv, Euroliga J24: E2026 partido 236, jue 21 ene 2027 20:45 Madrid, fecha y hora confirmadas, Movistar Arena (api-live.euroleague.net, leído 25 dic 2026). Añadido a lib/fixtures.ts el mismo día. */}
      <DateBound throughYmd="2027-01-21">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, jueves 21 de enero de 2027:</strong> Real Madrid–Maccabi Tel Aviv a las 20:45 (Movistar Arena). Punto de encuentro junto a Sol desde las 18:00, antes del partido o para verlo con nosotros — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-maccabi-tel-aviv-primera-visita-madrid-visitantes-sol" className="text-gold underline">
            ¿Primera vez en Madrid? Guía para visitantes del Real Madrid–Maccabi Tel Aviv junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-maccabi-tel-aviv-aficion-israeli-punto-encuentro-sol" className="text-gold underline">
            Afición del Maccabi Tel Aviv: Real Madrid–Maccabi, jueves 21 de enero junto a Sol
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–Olympiacos, Euroliga J21: E2026 partido 210, 2027-01-07 20:45 Madrid, fecha y hora confirmadas, Movistar Arena (comprobado 17 dic 2026 10:33). Artículo 17 dic 2026 (T-21), afición visitante del Olympiacos. */}
      <DateBound throughYmd="2027-01-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, jueves 7 de enero de 2027:</strong> Real Madrid–Olympiacos a las 20:45 (Movistar Arena). Punto de encuentro junto a Sol desde las 18:00, antes del partido o para verlo con nosotros — en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-olympiacos-descubre-euroliga-primera-vez-sol" className="text-gold underline">
            Descubre la Euroliga con el Real Madrid–Olympiacos
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-jueves-companeros-trabajo-sol" className="text-gold underline">
            Real Madrid–Olympiacos: un jueves con compañeros de trabajo
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-entender-estadisticas-baloncesto-sol" className="text-gold underline">
            Real Madrid–Olympiacos: cómo entender las estadísticas
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-punto-encuentro-sol" className="text-gold underline">
            Afición del Olympiacos en Madrid: punto de encuentro en Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-sol-a-movistar-arena-metro" className="text-gold underline">
            De Sol al Movistar Arena en Metro línea 2
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-previa-jueves-sol" className="text-gold underline">
            Previa y a qué hora llegar (jue 7 ene)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-despues-del-partido-sol" className="text-gold underline">
            Después del partido junto a Sol (Metro L2)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-griegos-residentes-madrid-sol" className="text-gold underline">
            Residentes griegos en Madrid: Real Madrid–Olympiacos, 7 de enero
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-grupo-dividido-aficion-griega-sol" className="text-gold underline">
            Afición del Olympiacos con y sin entrada: un plan para todo el grupo
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-ver-en-directo-sol" className="text-gold underline">
            Ver en directo junto a Sol sin entrada
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-fans-meeting-point-sol" hrefLang="en" className="text-gold underline">
            Olympiacos fans (English)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid–FC Barcelona, Euroliga J15 (E2026 partido 145 + Movistar Arena: jue 3 dic 20:45 Madrid): build-time date gate. */}
      <DateBound throughYmd="2026-12-03">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Euroliga: Real Madrid–FC Barcelona, jueves 3 de diciembre, 20:45 (Movistar Arena). Punto de encuentro junto a Sol desde las 18:00, antes y después del partido, y en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol" className="text-gold underline">
            El Clásico de baloncesto: punto de encuentro junto a Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-barcelona-basketball-thursday-sol" hrefLang="en" className="text-gold underline">
            Basketball&apos;s El Clásico (inglés)
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-barca-madrid-clasico-baloncesto-sol" className="text-gold underline">
            Afición del Barça en Madrid: punto de encuentro junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-barcelona-baloncesto-hoy-horarios-sol" className="text-gold underline">
            Hoy: a qué hora llegar y después del partido
          </Link>
        </p>
      </DateBound>
      {/* Nochevieja 2026 junto a Sol: guía práctica (encargo M-33). Sin horario ni medidas 2026. Visible desde el 9 dic (DG 9 dic 2026: enlazar la guía desde What's On) hasta el 31 dic. */}
      <DateBound throughYmd="2026-12-31">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Nochevieja junto a Sol, jueves 31 de diciembre: guía práctica para antes y después de las campanadas, a pie hasta Espoz y Mina 7 y estaciones de metro cercanas.{" "}
          <Link href="/es/noticias/nochevieja-sol-guia-practica" className="text-gold underline">
            Nochevieja junto a Sol: guía práctica
          </Link>
        </p>
      </DateBound>
      {/* Copa Osasuna: rfef.es dieciseisavos (lectura 2026-12-08). Último día Madrid mié 16; oculto desde jue 17 00:00. El Bernabéu del domingo 13 va en un DateBound aparte hasta el 13. */}
      <DateBound throughYmd="2026-12-16">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Afición de Osasuna:</strong> Rayo Majadahonda–Osasuna, miércoles 16 de diciembre a las 21:00 (Copa del Rey, Majadahonda), en directo en nuestras pantallas en O&apos;Connell St, Espoz y Mina 7 — punto de encuentro junto a Sol.{" "}
          <Link href="/es/noticias/aficion-osasuna-diciembre-sol" className="text-gold underline">
            Guía afición Osasuna: dic 2026 en Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, domingo 13 de diciembre:</strong> Real Madrid–Osasuna a las 21:00 (Bernabéu), en directo en nuestras pantallas en Dubliners, O&apos;Connell&apos;s, O&apos;Reilly&apos;s y Four Corner. Atlético–Valencia a las 14:00 no se emite antes de la apertura dominical (16:00); después del Metropolitano, punto de encuentro en Espoz y Mina 7. Por orden de llegada.{" "}
          <Link href="/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol" className="text-gold underline">
            Domingo 13: Atlético–Valencia y Real Madrid–Osasuna en Sol
          </Link>
          {" · "}
          <a
            href={GBP_MAPS_CID_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Cómo llegar
          </a>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-25">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Atlético de Madrid–Viking FK, miércoles 25 de noviembre, 21:00</strong> (Riyadh Air Metropolitano). Champions esta noche — punto de encuentro en O&apos;Connell St, Espoz y Mina 7, a menos de un minuto de Sol. Entrada por orden de llegada. No los Minnesota Vikings de la NFL.{" "}
          <Link href="/es/noticias/atletico-viking-miercoles-sol" className="text-gold underline">
            Guía Atlético–Viking FK
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-25">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Euroliga: Real Madrid–Žalgiris, miércoles 25 de noviembre, 20:45 (Movistar Arena). Afición Žalgiris: punto de encuentro junto a Sol antes o después.{" "}
          <Link href="/news/real-madrid-zalgiris-wednesday-night-sol" className="text-gold underline">
            Real Madrid–Žalgiris: miércoles por la noche junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/despues-real-madrid-zalgiris-goya-a-sol" className="text-gold underline">
            Después del partido: de Goya a Sol
          </Link>
        </p>
      </DateBound>
      <DateBound fromYmd="2026-11-22" throughYmd="2026-11-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Finales del Nations Championship en Twickenham, del viernes 27 al domingo 29 de noviembre (hora de Madrid): seis partidos en directo en nuestras pantallas en O&apos;Connell St, {ADDRESS.street} — punto de encuentro antes y después — Italia–Fiyi 17:40 vie, Irlanda–Australia 21:10 vie, Gales–Japón 14:10 sáb, Inglaterra–Nueva Zelanda 17:40 sáb, Escocia–Argentina 14:10 dom, <strong className="text-cream">final Francia–Sudáfrica 17:40 dom</strong>. Sábado 28 de noviembre: apertura excepcional a las 14:00.{" "}
          <Link
            href="/es/noticias/nations-championship-finals-fin-de-semana-sol"
            className="text-gold underline"
          >
            Guía del fin de semana de finales junto a Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/finales-nations-championship-plan-finde-sol" className="text-gold underline">
            Plan del finde: a qué hora llegar
          </Link>
          {" · "}
          <Link href="/es/noticias/irlanda-australia-rugby-viernes-noche-sol" className="text-gold underline">
            Irlanda–Australia: viernes noche
          </Link>
          {" · "}
          <Link href="/es/noticias/final-rugby-francia-sudafrica-domingo-sol" className="text-gold underline">
            La final: Francia–Sudáfrica
          </Link>
          {" · "}
          <Link href="/es/noticias/escocia-argentina-rugby-domingo-sol" className="text-gold underline">
            Escocia–Argentina: domingo 14:10
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-28">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          LaLiga: Real Madrid–Alavés, sábado 28 de noviembre, 21:00 (Bernabéu), en directo junto a Sol. Punto de encuentro junto a Sol antes o después.{" "}
          {sat28Nov14NoticeActive()
            ? "Sábado 28 de noviembre abrimos excepcionalmente a las 14:00."
            : "Los sábados abrimos a las 16:00."}{" "}
          <Link href="/news/real-madrid-alaves-saturday-night-sol" className="text-gold underline">
            Real Madrid–Alavés: sábado por la noche junto a Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Premier League: Arsenal–Manchester City, domingo 29 de noviembre, 17:30 (Emirates Stadium), en directo junto a Sol. Los domingos abrimos a las 16:00.{" "}
          <Link href="/es/noticias/arsenal-manchester-city-domingo-sol" className="text-gold underline">
            Arsenal–Man City: domingo de Premier junto a Sol
          </Link>
        </p>
      </DateBound>
      <div data-date-bound-wrap="">
        <DateBound throughYmd="2027-01-27">
          <p className="mb-6 text-sm text-cream-muted sm:text-base">
            UEFA Champions League (mié 27 ene 2027, 21:00): Atlético de Madrid–Fenerbahçe SK —{" "}
            <Link href="/news/atletico-madrid-fenerbahce-fans-meeting-point-sol" className="text-gold underline">
              guía punto de encuentro en Sol (EN)
            </Link>
            {" · "}
            <Link href="/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol" className="text-gold underline">
              Türkçe rehber (TR)
            </Link>
            .
          </p>
        </DateBound>
      </div>
      <p className="mb-6 text-sm text-cream-muted sm:text-base">
        Cómo funciona la etiqueta Confirmado en esta lista — solo hora de Madrid;
        pregunta en la barra:{" "}
        <Link
          href="/es/como-marca-confirmado-la-agenda-esta-puerta"
          className="text-gold underline"
        >
          cómo marca Confirmado la Agenda en esta puerta
        </Link>
        .
      </p>
      <WhatsOnEventsJsonLd locale="es" />
      <FixtureList locale="es" />
      <HowToGetHere locale="es" />

      <Section title="Deportes en directo en O'Connell St">
        <p>
          O&apos;Connell St es un pub irlandés junto a Puerta del Sol — Espoz y
          Mina 7. Retransmitimos grandes eventos deportivos en nuestras
          pantallas: fútbol, NFL, baloncesto, rugby, Fórmula 1,
          tenis y más. Consulta Hoy y los próximos 7 días, o pregunta en
          la barra si buscas un evento concreto.
        </p>
        <p>
          <Link href="/es/watch-football-madrid" className="text-gold underline">
            Ver fútbol y deporte en directo en Sol
          </Link>
          {" · "}
          <Link href="/es/nfl-madrid" className="text-gold underline">
            NFL en Madrid
          </Link>
        </p>
      </Section>


      <Section title="Chupitos a 1 € los jueves">
        <p>
          {RECURRING.thursdayShots.es}{" "}
          <Link
            href="/es/thursday-1-euro-shots"
            className="text-gold underline"
          >
            Chupitos a 1 € los jueves
          </Link>
        </p>
      </Section>
    </PageShell>
  );
}
