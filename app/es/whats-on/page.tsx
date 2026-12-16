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
import { ADDRESS, GBP_MAPS_CID_URL, SITE_NAME } from "@/lib/venue";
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
      {/* NFL semana 15: nfl.com by-week/week-15 (lectura 11 dic 2026) — sáb 19 23:00, dom 20 19:00 / 22:05 / 22:25 Madrid. TNF vie 02:15, SNF lun 02:20 y MNF mar 02:15 no se anuncian (saque <60 min antes del cierre). Artículo 11 dic 2026. Par del sábado noche (Eagles–Seahawks 23:00, Bills–Bears dom 02:20; cierre sáb 03:30, último saque 02:30) añadido 15 dic 2026 (nfl.com releído 15 dic). */}
      <DateBound throughYmd="2026-12-20">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL semana 15, domingo 20 de diciembre:</strong> ocho partidos a las 19:00 con Steelers–Ravens, 22:05 Cardinals–Jets, 22:25 Rams–Cowboys y Raiders–Broncos (hora de Madrid). Y el sábado 19 a las 23:00: Eagles–Seahawks. El domingo abrimos de 16:00 a 03:00, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/nfl-semana-15-domingo-sol" className="text-gold underline">
            NFL semana 15: el plan del domingo en Sol
          </Link>
          {" · "}
          <Link href="/news/nfl-week-15-sunday-plan-sol" hrefLang="en" className="text-gold underline">
            NFL Week 15 (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-15-noche-del-sabado-sol" className="text-gold underline">
            Sábado noche: Eagles–Seahawks 23:00 y Bills–Bears 02:20
          </Link>
          {" · "}
          <Link href="/news/nfl-week-15-saturday-night-double-sol" hrefLang="en" className="text-gold underline">
            Saturday night (English)
          </Link>
        </p>
      </DateBound>
      {/* NFL Week 16 (Christmas week): nfl.com by-week/week-16 read 16 Dec 2026 ~10:20 Madrid, ET+6. Sat 26 22:30 Bengals at Colts, Sun 27 02:00 Commanders at Vikings (Sat close 03:30), Sun 27 19:00 x6, 22:05, 22:25. Fri 25 games only as already listed in lib/fixtures (DG decides 24/25 Dec hours). Not announced (kick-off <60 min before close or hours not fixed): Texans-Eagles Fri 02:15, Rams-Seahawks Sat 02:15, SNF Mon 02:20, MNF Tue 02:15. Article 16 Dec 2026 (T-9). */}
      <DateBound throughYmd="2026-12-27">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL semana 16, semana de Navidad:</strong> sábado 26 de diciembre, 22:30 Colts–Bengals y 02:00 Vikings–Commanders; domingo 27 de diciembre, seis partidos a las 19:00, 22:05 Raiders–Titans y 22:25 Chiefs–49ers (hora de Madrid). Punto de encuentro junto a Sol, en directo en nuestras pantallas.{" "}
          <Link href="/es/noticias/nfl-semana-16-navidad-en-madrid-sol" className="text-gold underline">
            NFL semana 16: Navidad en Madrid
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-christmas-in-madrid-sol" hrefLang="en" className="text-gold underline">
            NFL Week 16 (English)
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
      {/* LaLiga J17 dom 20 dic: Rayo–Málaga 14:00 (Vallecas, punto de encuentro tras partido) + Getafe–Levante 18:30 Coliseum (getafecf.com, read 2026-12-06). */}
      <DateBound throughYmd="2026-12-20">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, domingo 20 de diciembre:</strong> Getafe–Levante a las 18:30 (Coliseum), en directo en nuestras pantallas en O&apos;Connell St, Espoz y Mina 7. Sin reservas, acceso por orden de llegada.{" "}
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
      <DateBound fromYmd="2026-12-03" throughYmd="2026-12-17">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Euroliga, jueves 17 de diciembre:</strong> Real Madrid–Valencia Basket a las 20:45 (Movistar Arena). Afición del Valencia: punto de encuentro en O&apos;Connell St, Espoz y Mina 7, junto a Sol — y en directo en nuestras pantallas. Sin reservas.{" "}
          <Link href="/es/noticias/aficion-valencia-basket-jueves-movistar-sol" className="text-gold underline">
            Afición Valencia Basket: jueves 17 dic en Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-copa-jueves-17-sol" className="text-gold underline">
            ¿Sin entrada? Real Madrid–Valencia Basket y la Copa en Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-copa-thursday-17-sol" hrefLang="en" className="text-gold underline">
            EuroLeague and Copa, Thu 17 (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-duelo-espanol-euroliga-sol" className="text-gold underline">
            Duelo español en la Euroliga: Real Madrid–Valencia
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-spanish-derby-euroleague-sol" hrefLang="en" className="text-gold underline">
            Spanish derby in the EuroLeague (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-despues-partido-pabellon-a-sol" className="text-gold underline">
            Después del partido: del Movistar Arena a Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-after-game-arena-to-sol" hrefLang="en" className="text-gold underline">
            After the game (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-antes-del-partido-sol-al-pabellon" className="text-gold underline">
            Antes del partido: quedada en Sol y línea 2 a Goya
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-before-game-sol-to-arena" hrefLang="en" className="text-gold underline">
            Before the game (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-visitantes-jueves-noche-sol" className="text-gold underline">
            ¿De visita en Madrid el jueves? La noche de deporte hora a hora
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-visitors-thursday-night-sol" hrefLang="en" className="text-gold underline">
            Visiting Madrid (English)
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-valencia-basket-en-tren-desde-valencia-a-sol" className="text-gold underline">
            En tren desde Valencia: de la estación a Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-valencia-basket-by-train-from-valencia-to-sol" hrefLang="en" className="text-gold underline">
            By train from Valencia (English)
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-15">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Copa del Rey, martes 15 de diciembre:</strong> Real Zaragoza–FC Barcelona a las 21:00 (La Romareda), en directo en nuestras pantallas en O&apos;Connell St, Espoz y Mina 7 — abrimos desde las 18:00.{" "}
          <Link href="/es/noticias/zaragoza-barcelona-martes-sol" className="text-gold underline">
            Guía Real Zaragoza–Barcelona del martes
          </Link>
          {" · "}
          <Link href="/news/zaragoza-barcelona-tuesday-night-sol" hrefLang="en" className="text-gold underline">
            Zaragoza v Barcelona guide (English)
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
      <DateBound throughYmd="2026-12-15">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Euroliga: Real Madrid–Bayern Múnich, martes 15 de diciembre, 20:45 (Movistar Arena). Afición del Bayern: punto de encuentro junto a Sol — en directo en nuestras pantallas en los tres pubs irlandeses.{" "}
          <Link href="/news/movistar-arena-bayern-fans-bar" hrefLang="en" className="text-gold underline">
            Movistar Arena Bayern Fans Bar (inglés)
          </Link>
          {" · "}
          <Link href="/de/real-madrid-bayern-basketball-treffpunkt-sol" hrefLang="de" className="text-gold underline">
            Bayern Fans Madrid Treffpunkt (alemán)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-bayern-sol-goya-and-back" hrefLang="en" className="text-gold underline">
            De Sol al Movistar Arena y vuelta (inglés)
          </Link>
          {" · "}
          <Link href="/de/real-madrid-bayern-hin-und-zurueck-sol-goya" hrefLang="de" className="text-gold underline">
            Hin und zurück: Sol – Goya (alemán)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-bayern-match-day-timing-sol" hrefLang="en" className="text-gold underline">
            Horario del día de partido desde Sol (inglés)
          </Link>
          {" · "}
          <Link href="/de/real-madrid-bayern-spieltag-zeitplan-sol" hrefLang="de" className="text-gold underline">
            Spieltag-Zeitplan ab Sol (alemán)
          </Link>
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
