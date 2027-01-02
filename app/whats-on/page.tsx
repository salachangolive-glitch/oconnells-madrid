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
  title: "What's On — Live Sports | O'Connell St Madrid",
  description:
    "What's On at O'Connell St Madrid: confirmed live sports with Madrid kickoff times. Football first, plus basketball, rugby, Formula 1, tennis and more when marked Confirmed.",
  path: "/whats-on",
});

export default function WhatsOnPage() {
  return (
    <PageShell locale="en" altLangHref="/es/whats-on">
      <PageHero
        eyebrow="What's On"
        title={`Next 7 days at ${SITE_NAME}`}
        lead="Live sport at our Irish pub near Puerta del Sol. All times are shown in Madrid time. Events marked ‘Confirmed’ are scheduled to be shown on our screens."
      />
      <p className="mb-8">
        <DirectionsButton locale="en" />
      </p>

      <PostMatchBanner locale="en" />
      {/* Nations Championship Sat 21 Nov: featured block, auto-hides after 21 Nov (Madrid). */}
      <RugbyHomeBanner locale="en" />
      <RugbyFinalsWeekendBanner locale="en" />
      {/* Spain v Chile rugby (ferugby.es 31 Aug 2026 calendar: sáb 14 nov 17:00 h, Butarque). */}
      <DateBound throughYmd="2026-11-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          World Rugby Nations Cup: Spain v Chile, Saturday 14 November, 17:00 (Estadio Ontime Butarque, Leganés), live near Sol. Chilean fans: a meeting point near Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Nations Championship rugby: Ireland v Fiji, Saturday 14 November, 21:10 Madrid time (Aviva Stadium, Dublin), live near Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Bryan Adams «Roll with the Punches» at the Movistar Arena, Tuesday 10 November, 20:30: meet at O&apos;Connell St, near Sol, before or after the concert.{" "}
          <Link href="/news/bryan-adams-madrid-gig-night-sol" className="text-gold underline">
            Bryan Adams gig night guide
          </Link>
        </p>
      </DateBound>
      {/* Serbia v Germany, UEFA Nations League (match.uefa.com id 2047887, 19:45Z = 20:45 CET; DFB 20:45 +0100; owner 12 Nov 14:58): build-time date gate. */}
      <DateBound throughYmd="2026-11-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          UEFA Nations League: Serbia v Germany, Friday 13 November, 20:45 (Belgrade), live near Sol.{" "}
          <Link href="/news/serbia-germany-friday-night-sol" className="text-gold underline">
            Serbia v Germany: Friday night in Sol
          </Link>
        </p>
      </DateBound>
      {/* Germany v Netherlands, UEFA Nations League (Radar OC11; match.uefa.com id 2047909, 19:45Z = 20:45 CET): build-time date gate. */}
      <DateBound throughYmd="2026-11-16">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          UEFA Nations League: Germany v Netherlands, Monday 16 November, 20:45 (Berlin), live near Sol.{" "}
          <Link href="/news/germany-netherlands-monday-night-sol" className="text-gold underline">
            Germany v Netherlands: Monday night in Sol
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Celta, LaLiga J13 (Radar OC9; realmadrid.com 21/10/2026 21:00 CET, Bernabéu): build-time date gate. */}
      <DateBound throughYmd="2026-11-21">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          LaLiga: Real Madrid v Celta, Saturday 21 November, 21:00 (Bernabéu), live near Sol.{" "}
          <Link href="/news/real-madrid-celta-saturday-night-sol" className="text-gold underline">
            Real Madrid v Celta: Saturday night in Sol
          </Link>
        </p>
      </DateBound>
      {/* Liverpool v Manchester United, PL MW11 (premierleague.com API: Sun 22 Nov 2026 16:30 GMT = 17:30 Madrid, Anfield; DAZN): build-time date gate. */}
      <DateBound throughYmd="2026-11-22">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Premier League: Liverpool v Manchester United, Sunday 22 November, 17:30 (Anfield), live near Sol. Open on Sundays from 16:00.{" "}
          <Link href="/news/liverpool-manchester-united-sunday-sol" className="text-gold underline">
            Liverpool v Man United: Sunday afternoon near Sol
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v PSV, UCL MD5 (owner 23 Nov 19:00 — Champions lead). */}
      <DateBound throughYmd="2026-11-24">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Real Madrid v PSV, Tuesday 24 November, 21:00</strong> (Bernabéu). Meeting point at O&apos;Connell St, Espoz y Mina 7 — less than a minute from Sol. First come, first served.{" "}
          <Link href="/news/real-madrid-psv-tuesday-night-sol" className="text-gold underline">
            Real Madrid v PSV guide
          </Link>
        </p>
      </DateBound>
      {/* Tokio Hotel gig night (Radar OC14; palaciovistalegre.com: Mon 23 Nov 2026, start time TBC): build-time date gate. */}
      <DateBound throughYmd="2026-11-23">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Tokio Hotel at Palacio Vistalegre, Monday 23 November, their only date in Spain: meet at O&apos;Connell St, near Sol, before or after the concert.{" "}
          <Link href="/news/tokio-hotel-madrid-gig-night-sol" className="text-gold underline">
            Tokio Hotel gig night guide
          </Link>
        </p>
      </DateBound>
      {/* Atlético v Real Betis, LaLiga J15 (laliga.com 2026-12-06T20:00Z = 21:00 Madrid, Metropolitano): build-time date gate. */}
      <DateBound throughYmd="2026-12-06">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga: Atlético de Madrid v Real Betis, Sunday 6 December, 21:00</strong> (Riyadh Air Metropolitano). Betis fans travelling up from Sevilla: meet near Sol before the match and come back after the final whistle — live on our screens at Dubliners, O&apos;Connell&apos;s, O&apos;Reilly&apos;s and Four Corner. Open on Sundays from 16:00. First come, first served.{" "}
          <a
            href={GBP_MAPS_CID_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Open directions
          </a>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, Monday 7 December:</strong> Sevilla v Málaga at 21:00 (Ramón Sánchez-Pizjuán), live on our screens at O&apos;Connell St, Espoz y Mina 7, near Sol. First come, first served.{" "}
          <Link href="/news/sevilla-malaga-monday-night-sol" className="text-gold underline">
            Sevilla–Málaga Monday guide
          </Link>
          {" · "}
          <Link href="/es/noticias/sevilla-malaga-lunes-sol" hrefLang="es" className="text-gold underline">
            Sevilla–Málaga (Español)
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-12-11">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, Friday 11 December:</strong> Elche v Sevilla at 21:00 (Estadio Martínez Valero), live on our screens at O&apos;Connell St, Espoz y Mina 7, near Sol. We open from 16:00.{" "}
          <Link href="/news/elche-sevilla-friday-night-sol" className="text-gold underline">
            Elche v Sevilla Friday guide
          </Link>
          {" · "}
          <Link href="/es/noticias/elche-sevilla-viernes-sol" hrefLang="es" className="text-gold underline">
            Elche–Sevilla (Español)
          </Link>
        </p>
      </DateBound>
      {/* EuroLeague Paris Basketball v Real Madrid: E2026 game 154, 19:45Z = 20:45 Madrid (Thu 10 Dec, Adidas Arena). Article 8 Dec 2026. Build-time date gate. */}
      <DateBound throughYmd="2026-12-09">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">EuroLeague, Thursday 10 December:</strong> Paris Basketball v Real Madrid at 20:45 (Adidas Arena, Paris), live on our screens at O&apos;Connell St. We open at 18:00.{" "}
          <Link href="/news/paris-real-madrid-basketball-thursday-night-sol" className="text-gold underline">
            Paris v Real Madrid: Thursday night near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-baloncesto-jueves-sol" hrefLang="es" className="text-gold underline">
            Paris–Real Madrid (Español)
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-thursday-evening-plan-sol" className="text-gold underline">
            Thursday plan: 18:00 doors, €1 shots, 20:45 tip-off
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-plan-tarde-jueves-sol" hrefLang="es" className="text-gold underline">
            Plan del jueves (Español)
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-madridistas-meeting-point-sol" className="text-gold underline">
            Real Madrid fans' meeting point
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-madridistas-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Punto de encuentro madridista (Español)
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-after-the-game-thursday-night-sol" className="text-gold underline">
            After the game: Thursday night near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-despues-del-partido-jueves-noche-sol" hrefLang="es" className="text-gold underline">
            Después del partido (Español)
          </Link>
          {" · "}
          <Link href="/news/paris-real-madrid-tonight-first-euroleague-night-sol" className="text-gold underline">
            Tonight: a first EuroLeague night near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/paris-real-madrid-esta-noche-primera-euroliga-sol" hrefLang="es" className="text-gold underline">
            Tu primera Euroliga (Español)
          </Link>
        </p>
      </DateBound>
      {/* Leinster v Sale Sharks, Champions Cup R2: epcrugby.com match 293332, 17:30Z = 18:30 Madrid (Sat 12 Dec, Laya Arena). Article 8 Dec 2026. */}
      <DateBound throughYmd="2026-12-12">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Champions Cup rugby, Saturday 12 December:</strong> Leinster v Sale Sharks at 18:30 Madrid time (Laya Arena, Dublin). Fans&apos; meeting point at Espoz y Mina 7 from 16:00, live on our screens.{" "}
          <Link href="/news/leinster-sale-champions-cup-saturday-sol" className="text-gold underline">
            Leinster v Sale: Irish rugby Saturday near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-champions-cup-sabado-sol" hrefLang="es" className="text-gold underline">
            Leinster–Sale (Español)
          </Link>
          {" · "}
          <Link href="/news/saturday-12-december-rugby-premier-league-sol" className="text-gold underline">
            Saturday hour by hour: rugby and Premier League
          </Link>
          {" · "}
          <Link href="/es/noticias/sabado-12-diciembre-rugby-premier-sol" hrefLang="es" className="text-gold underline">
            El sábado hora a hora: rugby y Premier (Español)
          </Link>
          {" · "}
          <Link href="/news/sale-sharks-fans-madrid-meeting-point-sol" className="text-gold underline">
            Sale Sharks fans: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-sale-sharks-madrid-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Afición de Sale Sharks (Español)
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-first-rugby-match-guide-sol" className="text-gold underline">
            First rugby match? Leinster v Sale explained
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-primer-partido-rugby-guia-sol" hrefLang="es" className="text-gold underline">
            Primer partido de rugby (Español)
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-saturday-arrival-and-after-sol" className="text-gold underline">
            Saturday: when to arrive and after the match
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-sabado-llegada-y-despues-sol" hrefLang="es" className="text-gold underline">
            A qué hora llegar y después (Español)
          </Link>
          {" · "}
          <Link href="/news/champions-cup-saturday-leinster-munster-sol" className="text-gold underline">
            Champions Cup Saturday: Leinster 18:30, Munster 21:00
          </Link>
          {" · "}
          <Link href="/es/noticias/champions-cup-sabado-leinster-munster-sol" hrefLang="es" className="text-gold underline">
            Sábado de Champions Cup (Español)
          </Link>
          {" · "}
          <Link href="/news/leinster-sale-tonight-madrid-rugby-players-sol" className="text-gold underline">
            Play rugby in Madrid? Leinster v Sale tonight
          </Link>
          {" · "}
          <Link href="/es/noticias/leinster-sale-esta-noche-jugadores-rugby-madrid-sol" hrefLang="es" className="text-gold underline">
            Jugadores de rugby en Madrid (Español)
          </Link>
        </p>
      </DateBound>
      {/* NFL Week 14 Sunday: nfl.com by-week/week-14 — 18:00Z (19:00), 21:05Z (22:05), 21:25Z (22:25) Madrid. SNF 02:20 Mon not promised in full (Sun close 03:00). Article 8 Dec 2026. */}
      <DateBound throughYmd="2026-12-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL Week 14, Sunday 13 December:</strong> 19:00 early games incl. Chiefs at Bengals, 22:05 Chargers at Raiders, 22:25 Giants at Seahawks and Rams at 49ers (Madrid time). Open 16:00–03:00, live on our screens.{" "}
          <Link href="/news/nfl-week-14-sunday-plan-sol" className="text-gold underline">
            NFL Week 14: Sunday plan near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-domingo-sol" hrefLang="es" className="text-gold underline">
            NFL semana 14 (Español)
          </Link>
          {" · "}
          <Link href="/news/chiefs-bengals-fans-meeting-point-sol" className="text-gold underline">
            Chiefs and Bengals fans' meeting point
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Afición de Chiefs y Bengals (Español)
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-late-games-sunday-sol" className="text-gold underline">
            Late games 22:05 and 22:25: fans' meeting point
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol" hrefLang="es" className="text-gold underline">
            Partidos de la noche (Español)
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-first-nfl-sunday-guide-sol" className="text-gold underline">
            Your first NFL Sunday: newcomer's guide
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol" hrefLang="es" className="text-gold underline">
            Tu primer domingo de NFL (Español)
          </Link>
          {" · "}
          <Link href="/news/eagles-colts-fans-meeting-point-sol" className="text-gold underline">
            Colts at Eagles: fans' meeting point
          </Link>
          {" · "}
          <Link href="/es/noticias/aficion-eagles-colts-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Afición de Eagles y Colts (Español)
          </Link>
          {" · "}
          <Link href="/news/nfl-week-14-americans-in-madrid-sunday-sol" className="text-gold underline">
            Americans in Madrid: NFL Sunday in Madrid time
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol" hrefLang="es" className="text-gold underline">
            Estadounidenses en Madrid (Español)
          </Link>
        </p>
      </DateBound>
      {/* NFL Week 16 (Christmas week): nfl.com by-week/week-16 read 16 Dec 2026 ~10:20 Madrid, ET+6. Sat 26 22:30 Bengals at Colts, Sun 27 02:00 Commanders at Vikings (Sat close 03:30), Sun 27 19:00 x6, 22:05, 22:25. Fri 25 games only as already listed in lib/fixtures (DG decides 24/25 Dec hours). Not announced (kick-off <60 min before close or hours not fixed): Texans-Eagles Fri 02:15, Rams-Seahawks Sat 02:15, SNF Mon 02:20, MNF Tue 02:15. Article 16 Dec 2026 (T-9). */}
      <DateBound throughYmd="2026-12-27">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL Week 16, Sunday 27 December:</strong> six games at 19:00, 22:05 Titans at Raiders, 22:25 49ers at Chiefs (Madrid time). Fans&apos; meeting point near Sol, live on our screens.{" "}
          <Link href="/news/nfl-week-16-christmas-in-madrid-sol" className="text-gold underline">
            NFL Week 16: Christmas in Madrid
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-post-christmas-weekend-sol" className="text-gold underline">
            Post-Christmas weekend: Sat 26 &amp; Sun 27 Dec
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-sunday-27-december-sol" className="text-gold underline">
            Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-us-fans-madrid-time-zones-sol" className="text-gold underline">
            US fans in Madrid: Week 16 ET/PT to Madrid time guide
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-sunday-arrival-plan-sol" className="text-gold underline">
            Sun 27 Dec NFL near Sol: arrival times &amp; evening plan (19:00 to 49ers–Chiefs 22:25)
          </Link>
          {" · "}
          <Link href="/news/nfl-week-16-49ers-chiefs-late-window-sol" className="text-gold underline">
            Sun 27 Dec late window: Titans–Raiders 22:05 &amp; 49ers–Chiefs 22:25
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-16-navidad-en-madrid-sol" hrefLang="es" className="text-gold underline">
            NFL semana 16 (Español)
          </Link>
        </p>
      </DateBound>
      {/* NFL Week 17 (New Year's Sunday 3 Jan 2027): nfl.com by-week/week-17 re-verified 18 Dec 2026, ET+6. 7 games 19:00, Raiders at Cardinals 22:05, Lions at Bears 22:25. Open 16:00-03:00. TBD games and 02:15/02:20 closing slots excluded. */}
      <DateBound throughYmd="2027-01-03">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">NFL Week 17, New Year&apos;s Sunday 3 January:</strong> eight games at 19:00 incl. Giants at Cowboys and Bills at Dolphins, 22:05 Raiders at Cardinals, 22:25 Lions at Bears and Eagles at 49ers (Madrid time). Fans&apos; meeting point less than a minute from Sol, open 16:00–03:00, live on our screens.{" "}
          <Link href="/news/nfl-week-17-new-year-sunday-sol" className="text-gold underline">
            NFL Week 17: New Year&apos;s Sunday near Sol
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-early-sunday-games-19h-sol" className="text-gold underline">
            Early window 19:00: eight confirmed games
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-saturday-night-full-schedule-sol" className="text-gold underline">
            Full confirmed schedule &amp; Sat 2 Jan night
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-sunday-american-expats-madrid-sol" className="text-gold underline">
            NFL Sunday 3 January for Americans in Madrid
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-sunday-for-football-fans-sol" className="text-gold underline">
            NFL Week 17 for football fans: Sunday 3 January
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-watching-solo-weekend-sol" className="text-gold underline">
            Watching NFL Week 17 on your own? Saturday and Sunday near Sol
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-division-rivalries-weekend-sol" className="text-gold underline">
            NFL Week 17: the division rivalries to follow this weekend
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-sunday-defence-special-teams-watching-guide-sol" className="text-gold underline">
            NFL Week 17 on Sunday: follow the defence and special teams
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-sunday-mixed-fans-groups-sol" className="text-gold underline">
            NFL Sun 3 Jan: guide for friends supporting different teams
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-saturday-beginners-guide-sol" className="text-gold underline">
            New to the NFL? Saturday 2 Jan beginners&apos; guide near Sol
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-eagles-49ers-late-sunday-sol" className="text-gold underline">
            Sun 3 Jan night: Eagles–49ers 22:25 &amp; Broncos–Patriots 02:20
          </Link>
          {" · "}
          <Link href="/news/nfl-week-17-lions-bears-late-games-sol" className="text-gold underline">
            Late window: Raiders–Cardinals 22:05 &amp; Lions–Bears 22:25
          </Link>
          {" · "}
          <Link href="/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol" className="text-gold underline">
            NFL semana 17 (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Dubai Basketball, EuroLeague R20: E2026 game 195, 20:00Z = 21:00 Madrid, confirmedHour (DG 23 Nov: feed beats movistararena.es 20:00). Article 8 Dec 2026 (T-21). */}
      <DateBound throughYmd="2026-12-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">EuroLeague, Tuesday 29 December:</strong> Real Madrid v Dubai Basketball at 21:00 (Movistar Arena). Fans&apos; meeting point near Sol from 18:00, before and after the game — live on our screens.{" "}
          <Link href="/news/real-madrid-dubai-basketball-fans-meeting-point-sol" className="text-gold underline">
            Real Madrid v Dubai: fans&apos; meeting point near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-baloncesto-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Real Madrid–Dubai (Español)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-basketball-christmas-week-sol" className="text-gold underline">
            Christmas week: watch Real Madrid v Dubai near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-baloncesto-semana-navidad-sol" hrefLang="es" className="text-gold underline">
            Semana de Navidad (Español)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-first-euroleague-game-guide-sol" className="text-gold underline">
            First EuroLeague game? Real Madrid v Dubai explained
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-primer-partido-euroliga-guia-sol" hrefLang="es" className="text-gold underline">
            Tu primera Euroliga (Español)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-tip-off-time-madrid-dubai-sol" className="text-gold underline">
            21:00 in Madrid, midnight in Dubai: tip-off times
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-hora-madrid-y-dubai-sol" hrefLang="es" className="text-gold underline">
            Hora en Madrid y en Dubái (Español)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-plan-ahead-tuesday-29-december-sol" className="text-gold underline">
            Plan ahead: organise Tuesday 29 Dec near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-arena-to-sol-metro" className="text-gold underline">
            Movistar Arena to Sol by Metro line 2
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-pre-game-arrival-times-sol" className="text-gold underline">
            Pre-game plan &amp; what time to arrive (Tue 29 Dec)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-watch-without-ticket-sol" className="text-gold underline">
            Watch live near Sol without a ticket
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-after-the-game-sol" className="text-gold underline">
            After the game near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-sol-hotels-evening-plan" className="text-gold underline">
            Evening plan from hotels near Sol (Tue 29 Dec)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-visiting-fans-sol-guide" className="text-gold underline">
            Visiting Dubai Basketball fans guide (Tue 29 Dec)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-tomorrow-international-students-sol" className="text-gold underline">
            Tomorrow: Real Madrid v Dubai for international students
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-friends-predictions-night-sol" className="text-gold underline">
            Tomorrow: Real Madrid v Dubai predictions night with friends
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-tonight-evening-for-two-sol" className="text-gold underline">
            Tonight: Real Madrid v Dubai as an evening for two
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-join-after-tip-off-catch-up-sol" className="text-gold underline">
            Joining Real Madrid v Dubai after tip-off: how to catch up
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-solo-fans-tuesday-sol" className="text-gold underline">
            Watching on your own? Solo fans guide for Real Madrid v Dubai (Tue 29 Dec)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-dubai-three-days-matchday-checklist-sol" className="text-gold underline">
            3 days out: Tuesday 29 Dec matchday checklist near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-dubai-organizar-martes-29-diciembre-sol" hrefLang="es" className="text-gold underline">
            Organiza el martes 29 (Español)
          </Link>
        </p>
      </DateBound>
      {/* Premier MW18 Wed 30 Dec 2026: ESPN eng.1 scoreboard 20261230 (read 22 Dec 2026). Through Wed 30; Tue 29 games off agenda daily 30 Dec 2026. */}
      <DateBound fromYmd="2026-12-30" throughYmd="2026-12-30">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Premier League matchweek 18:</strong> Wednesday 30 December — seven evening games at 20:30 and 21:15 Madrid time, live on our screens from 18:00 at Espoz y Mina 7.{" "}
          <Link href="/news/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol" className="text-gold underline">
            Premier MW18: Wed 30 Dec near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/premier-league-jornada-18-martes-miercoles-29-30-diciembre-sol" hrefLang="es" className="text-gold underline">
            Premier jornada 18 (Español)
          </Link>
        </p>
      </DateBound>
      {/* Copa del Rey octavos 5–7 Jan 2027: rfef.es octavos announcement (read 22 Dec 2026). Through Thu 7 Jan; Antequera 16:30 mié 6 omitted (before doors). */}
      <DateBound throughYmd="2027-01-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Copa del Rey round of 16:</strong> single-leg ties 5–7 January 2027 — meeting point near Sol, published hours, live on our screens at RFEF kick-off times.{" "}
          <Link href="/news/copa-del-rey-octavos-january-2027-sol" className="text-gold underline">
            Copa octavos: 5–7 Jan near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/copa-del-rey-octavos-enero-2027-sol" hrefLang="es" className="text-gold underline">
            Copa octavos (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Laguna Tenerife, Liga Endesa ACB R16: Sat 2 Jan 2027 21:00 Madrid, Movistar Arena (Radar 24 Dec 2026). Article 26 Dec 2026 (T-7). */}
      <DateBound throughYmd="2027-01-02">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Liga Endesa ACB, Saturday 2 January 2027:</strong> Real Madrid v Laguna Tenerife at 21:00 (Movistar Arena). Fans&apos; meeting point near Sol from 16:00, before and after the game — live on our screens.{" "}
          <Link href="/news/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol" className="text-gold underline">
            Real Madrid v Laguna Tenerife: the tactics to watch for
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-new-year-saturday-arrival-plan-sol" className="text-gold underline">
            Real Madrid v Laguna Tenerife: what time to arrive on Saturday 2 January
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-english-spanish-basketball-language-exchange-sol" className="text-gold underline">
            Real Madrid v Laguna Tenerife: practise English and Spanish while you watch
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-tonight-spontaneous-saturday-visitors-sol" className="text-gold underline">
            Tonight near Sol: a spontaneous plan for Real Madrid v Laguna Tenerife
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-discover-liga-endesa-sol" className="text-gold underline">
            Discover Liga Endesa: Real Madrid v Laguna Tenerife
          </Link>
          {" · "}
          <Link href="/news/laguna-tenerife-fans-madrid-real-madrid-acb-sol" className="text-gold underline">
            Laguna Tenerife fans in Madrid: Sat 2 Jan near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-after-game-arena-to-sol" className="text-gold underline">
            After Real Madrid v Laguna Tenerife: from Movistar Arena to Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-laguna-tenerife-basketball-meeting-point-sol" className="text-gold underline">
            Real Madrid v Laguna Tenerife: fans&apos; meeting point near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-laguna-tenerife-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Real Madrid–Laguna Tenerife (Español)
          </Link>
        </p>
      </DateBound>
      {/* Champions Cup rugby round 3: 8–10 Jan 2027 (Radar 27 Dec 2026, EPCR). Article 27 Dec 2026 (T-12). */}
      <DateBound throughYmd="2027-01-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Champions Cup rugby, 8–10 January 2027:</strong> Glasgow v Leicester Fri 21:00; Leinster v Pau Sat 18:30; Connacht v Toulouse Sat 21:00; Bordeaux v Munster Sun 16:15. Irish rugby fans&apos; meeting point near Sol — live on our screens.{" "}
          <Link href="/news/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol" className="text-gold underline">
            Pau, Toulouse and Bordeaux: Champions Cup 9–10 January
          </Link>
          {" · "}
          <Link href="/news/bordeaux-munster-champions-cup-sunday-rugby-scoring-guide-sol" className="text-gold underline">
            Bordeaux v Munster on Sunday: a guide to understanding rugby
          </Link>
          {" · "}
          <Link href="/news/glasgow-leicester-champions-cup-scottish-english-rugby-fans-sol" className="text-gold underline">
            Glasgow v Leicester: Scottish and English rugby fans, Friday 8 January
          </Link>
          {" · "}
          <Link href="/news/leinster-pau-champions-cup-saturday-scrums-lineouts-rucks-sol" className="text-gold underline">
            Leinster v Pau on Saturday: understanding scrums, line-outs and rucks
          </Link>
          {" · "}
          <Link href="/news/champions-cup-round-3-irish-rugby-weekend-sol" className="text-gold underline">
            Champions Cup 8–10 Jan: Irish rugby weekend near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/champions-cup-jornada-3-rugby-irlandes-sol" hrefLang="es" className="text-gold underline">
            Champions Cup (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v FIATC Girona, Liga Endesa R17: Sun 10 Jan 2027 19:00 Madrid, Movistar Arena (Radar 31 Dec 2026; moved from 12:30). */}
      <DateBound throughYmd="2027-01-10">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Liga Endesa, Sunday 10 January 2027:</strong> Real Madrid v FIATC Girona at 19:00 (Movistar Arena). Fans&apos; meeting point near Sol from 16:00 — live on our screens.{" "}
          <Link href="/news/real-madrid-girona-sunday-two-sports-rugby-then-basketball-sol" className="text-gold underline">
            Sunday 10 January: Bordeaux v Munster rugby, then Real Madrid v Girona basketball
          </Link>
          {" · "}
          <Link href="/news/real-madrid-girona-basketball-sunday-meeting-point-sol" className="text-gold underline">
            Real Madrid v Girona: Sunday 10 January at 19:00 near Sol
          </Link>
        </p>
      </DateBound>
      {/* Cabalgata de Reyes: Tue 5 Jan 2027 from 18:00 (Radar 27 Dec 2026, esmadrid). Article 28 Dec 2026 (T-8). */}
      <DateBound throughYmd="2027-01-05">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Three Kings parade, Tuesday 5 January 2027:</strong> from 18:00, Castellana to Cibeles. Meeting point for adult visitors near Sol afterwards.{" "}
          <Link href="/news/three-kings-eve-madrid-2027-alternative-evening-sol" className="text-gold underline">
            Skipping the Three Kings parade? An evening near Sol on 5 January
          </Link>
          {" · "}
          <Link href="/news/three-kings-madrid-2027-traditions-adult-visitors-sol" className="text-gold underline">
            Three Kings 2027: the traditions behind the parade
          </Link>
          {" · "}
          <Link href="/news/three-kings-parade-madrid-2027-after-parade-sol" className="text-gold underline">
            Three Kings parade, Tue 5 Jan: meet near Sol afterwards
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Anadolu Efes, EuroLeague R23: E2026 game 224, Thu 14 Jan 2027 20:45 Madrid, confirmedHour, Movistar Arena (Radar 24 Dec 2026). Article 24 Dec 2026 (T-21), visiting Anadolu Efes fans. */}
      <DateBound throughYmd="2027-01-14">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">EuroLeague, Thursday 14 January 2027:</strong> Real Madrid v Anadolu Efes at 20:45 (Movistar Arena). Fans&apos; meeting point near Sol from 18:00, before the game or to watch it with us — live on our screens.{" "}
          <Link href="/news/anadolu-efes-travelling-fans-madrid-trip-checklist-sol" className="text-gold underline">
            Travelling from Türkiye for Real Madrid v Anadolu Efes: trip checklist
          </Link>
          {" · "}
          <Link href="/news/real-madrid-anadolu-efes-turkish-residents-students-sol" className="text-gold underline">
            Turkish fans living in Madrid: Real Madrid v Anadolu Efes, Thu 14 Jan
          </Link>
          {" · "}
          <Link href="/news/real-madrid-anadolu-efes-basketball-positions-guide-sol" className="text-gold underline">
            Real Madrid v Anadolu Efes: a guide to basketball positions
          </Link>
          {" · "}
          <Link href="/news/real-madrid-anadolu-efes-fans-meeting-point-sol" className="text-gold underline">
            Anadolu Efes fans in Madrid: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-anadolu-efes-sol-to-arena-metro" className="text-gold underline">
            Sol to Movistar Arena by Metro line 2
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-anadolu-efes-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Anadolu Efes fans (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v LASK, UEFA Champions League league phase MD7: UEFA match 2049661, Tue 19 Jan 2027 20:00Z = 21:00 CET (re-checked 25 Dec 2026). Already in lib/fixtures.ts; outside the What's On list window until early January, so noted here. */}
      <DateBound throughYmd="2027-01-19">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Champions League, Tuesday 19 January 2027:</strong> Real Madrid v LASK at 21:00 (Bernabéu). LASK fans&apos; meeting point near Sol from 18:00, before the game or to watch it with us — live on our screens.{" "}
          <Link href="/news/lask-fans-madrid-meeting-point-sol" className="text-gold underline">
            LASK fans in Madrid: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/de/real-madrid-lask-treffpunkt-sol" hrefLang="de" className="text-gold underline">
            LASK-Fans (Deutsch)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Maccabi Tel Aviv, EuroLeague R24: E2026 game 236, Thu 21 Jan 2027 20:45 Madrid, confirmedDate/confirmedHour true, Movistar Arena (api-live.euroleague.net, read 25 Dec 2026). Added to lib/fixtures.ts the same day. */}
      <DateBound throughYmd="2027-01-21">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">EuroLeague, Thursday 21 January 2027:</strong> Real Madrid v Maccabi Tel Aviv at 20:45 (Movistar Arena). Fans&apos; meeting point near Sol from 18:00, before the game or to watch it with us — live on our screens.{" "}
          <Link href="/news/real-madrid-maccabi-tel-aviv-first-visit-madrid-israeli-visitors-sol" className="text-gold underline">
            First time in Madrid? A visitor&apos;s guide to Real Madrid v Maccabi Tel Aviv near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol" className="text-gold underline">
            Maccabi Tel Aviv fans: Real Madrid v Maccabi, Thu 21 January near Sol
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Olympiacos, EuroLeague R21: E2026 game 210, localDate 2027-01-07T20:45:00, confirmedDate/confirmedHour true, MOVISTAR ARENA (re-checked 17 Dec 2026 10:33). Article 17 Dec 2026 (T-21), visiting Olympiacos fans. */}
      <DateBound throughYmd="2027-01-07">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">EuroLeague, Thursday 7 January 2027:</strong> Real Madrid v Olympiacos at 20:45 (Movistar Arena). Fans&apos; meeting point near Sol from 18:00, before the game or to watch it with us — live on our screens.{" "}
          <Link href="/news/real-madrid-olympiacos-discover-euroleague-first-time-sol" className="text-gold underline">
            Discover the EuroLeague with Real Madrid v Olympiacos
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-after-work-colleagues-thursday-sol" className="text-gold underline">
            Real Madrid v Olympiacos: a Thursday evening with work colleagues
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-understanding-basketball-statistics-sol" className="text-gold underline">
            Real Madrid v Olympiacos: understanding the basketball statistics
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-fans-meeting-point-sol" className="text-gold underline">
            Olympiacos fans in Madrid: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-sol-to-arena-metro" className="text-gold underline">
            Sol to Movistar Arena by Metro line 2
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-pre-game-sol-thursday" className="text-gold underline">
            Pre-game plan &amp; what time to arrive (Thu 7 Jan)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-after-the-game-sol" className="text-gold underline">
            After the game near Sol (Metro L2)
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-greek-residents-madrid-sol" className="text-gold underline">
            Greek residents in Madrid: Real Madrid v Olympiacos, 7 January
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-split-group-greek-fans-sol" className="text-gold underline">
            Olympiacos fans with and without tickets: a plan for your whole group
          </Link>
          {" · "}
          <Link href="/news/real-madrid-olympiacos-watch-live-sol-without-ticket" className="text-gold underline">
            Watch live near Sol without a ticket
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-olympiacos-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Real Madrid–Olympiacos (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v FC Barcelona, EuroLeague R15 (E2026 game 145 + Movistar Arena: Thu 3 Dec 20:45 Madrid): build-time date gate. */}
      <DateBound throughYmd="2026-12-03">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          EuroLeague: Real Madrid v FC Barcelona, Thursday 3 December, 20:45 (Movistar Arena). Meeting point near Sol from 18:00, before and after the game — live on our screens.{" "}
          <Link href="/news/real-madrid-barcelona-basketball-thursday-sol" className="text-gold underline">
            Basketball&apos;s El Clásico: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/es/noticias/real-madrid-barcelona-baloncesto-jueves-sol" hrefLang="es" className="text-gold underline">
            El Clásico de baloncesto (español)
          </Link>
          {" · "}
          <Link href="/news/barca-fans-madrid-basketball-clasico-sol" className="text-gold underline">
            Barça fans in Madrid: meeting point near Sol
          </Link>
          {" · "}
          <Link href="/news/real-madrid-barcelona-basketball-tonight-timeline-sol" className="text-gold underline">
            Tonight: when to arrive and after the game
          </Link>
        </p>
      </DateBound>
      {/* Nochevieja 2026 junto a Sol: guía práctica (encargo M-33). Sin horario ni medidas 2026. Visible desde el 9 dic (DG 9 dic 2026: enlazar la guía desde What's On) hasta el 31 dic. */}
      <DateBound throughYmd="2026-12-31">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          New Year&apos;s Eve near Sol, Thursday 31 December: a practical guide to before and after the chimes, the walk to Espoz y Mina 7 and nearby Metro stations.{" "}
          <Link href="/news/new-years-eve-sol-practical-guide" className="text-gold underline">
            New Year&apos;s Eve near Sol: practical guide
          </Link>
        </p>
      </DateBound>
      {/* Osasuna Copa: rfef.es dieciseisavos (read 2026-12-08). Last Madrid day Wed 16; hidden from Thu 17 00:00. Sunday 13 Bernabéu is a separate DateBound through 13 Dec. */}
      <DateBound throughYmd="2026-12-16">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Osasuna fans in Madrid:</strong> Rayo Majadahonda v Osasuna, Wednesday 16 December at 21:00 (Copa del Rey, Majadahonda), live on our screens at O&apos;Connell St, Espoz y Mina 7 — meeting point near Sol.{" "}
          <Link href="/es/noticias/aficion-osasuna-diciembre-sol" hrefLang="es" className="text-gold underline">
            Osasuna fans guide: December 2026 near Sol (Español)
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Osasuna 21:00, LaLiga J16. Atlético v Valencia 14:00 is before Sunday doors (16:00, owner via DG 3 Dec 2026 01:21) and is not announced. */}
      <DateBound throughYmd="2026-12-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">LaLiga, Sunday 13 December:</strong> Real Madrid v Osasuna at 21:00 (Bernabéu), live on our screens at Dubliners, O&apos;Connell&apos;s, O&apos;Reilly&apos;s and Four Corner. Atlético v Valencia at 14:00 is not screened before Sunday opening (16:00); after the Metropolitano, meeting point at Espoz y Mina 7. First come, first served.{" "}
          <Link href="/es/noticias/domingo-13-diciembre-laliga-punto-encuentro-sol" hrefLang="es" className="text-gold underline">
            Sunday 13: Atlético–Valencia and Real Madrid–Osasuna near Sol (Español)
          </Link>
          {" · "}
          <a
            href={GBP_MAPS_CID_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-gold underline"
          >
            Open directions
          </a>
        </p>
      </DateBound>
      {/* Atlético v Viking FK, UCL MD5 (owner 25 Nov 08:00 — Champions lead before EuroLeague and rugby). */}
      <DateBound throughYmd="2026-11-25">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          <strong className="text-cream">Atlético de Madrid v Viking FK, Wednesday 25 November, 21:00</strong> (Riyadh Air Metropolitano). Champions tonight — meeting point at O&apos;Connell St, Espoz y Mina 7, less than a minute from Sol. First come, first served. Not the NFL Minnesota Vikings.{" "}
          <Link href="/news/atletico-viking-wednesday-night-sol" className="text-gold underline">
            Atlético v Viking FK guide
          </Link>
          {" · "}
          <Link href="/es/noticias/atletico-viking-miercoles-sol" className="text-gold underline">
            En español
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Žalgiris, EuroLeague (Movistar Arena 25 Nov 20:45, E2026 game 139, round 14): build-time date gate. */}
      <DateBound throughYmd="2026-11-25">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          EuroLeague: Real Madrid v Žalgiris, Wednesday 25 November, 20:45 (Movistar Arena). Lithuanian / Žalgiris fans: meeting point near Sol before or after.{" "}
          <Link href="/news/real-madrid-zalgiris-wednesday-night-sol" className="text-gold underline">
            Real Madrid v Žalgiris: Wednesday night near Sol
          </Link>
          {" · "}
          <Link href="/news/after-real-madrid-zalgiris-goya-to-sol" className="text-gold underline">
            After the game: Goya to Sol
          </Link>
        </p>
      </DateBound>
      {/* Nations Championship Finals Weekend, Twickenham (additional; owner 22 Nov 19:44 — after near-term football/Champions). */}
      <DateBound fromYmd="2026-11-22" throughYmd="2026-11-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Nations Championship Finals at Twickenham, Friday 27 – Sunday 29 November (Madrid time): six matches live on our screens at O&apos;Connell St, {ADDRESS.street} — meeting point before and after — Italy v Fiji 17:40 Fri, Ireland v Australia 21:10 Fri, Wales v Japan 14:10 Sat, England v New Zealand 17:40 Sat, Scotland v Argentina 14:10 Sun, <strong className="text-cream">final France v South Africa 17:40 Sun</strong>. Saturday 28 November: doors open exceptionally at 14:00.{" "}
          <Link
            href="/news/nations-championship-finals-twickenham-sol"
            className="text-gold underline"
          >
            Finals weekend guide near Sol
          </Link>
          {" · "}
          <Link href="/news/nations-championship-finals-weekend-plan-sol" className="text-gold underline">
            Weekend plan: when to arrive
          </Link>
          {" · "}
          <Link href="/news/ireland-australia-rugby-friday-night-sol" className="text-gold underline">
            Ireland v Australia: Friday night
          </Link>
          {" · "}
          <Link href="/news/france-south-africa-rugby-final-sunday-sol" className="text-gold underline">
            The final: France v South Africa
          </Link>
          {" · "}
          <Link href="/news/scotland-argentina-rugby-sunday-sol" className="text-gold underline">
            Scotland v Argentina: Sunday 14:10
          </Link>
        </p>
      </DateBound>
      {/* Real Madrid v Alavés, LaLiga J14 (laliga.com gameweek-14, read 19 Nov 2026: 2026-11-28T20:00Z = 21:00 Madrid, Bernabéu): build-time date gate. */}
      <DateBound throughYmd="2026-11-28">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          LaLiga: Real Madrid v Alavés, Saturday 28 November, 21:00 (Bernabéu), live near Sol. A fans meeting point near Sol before or after.{" "}
          {sat28Nov14NoticeActive()
            ? "Saturday 28 November we open exceptionally at 14:00."
            : "Open on Saturdays from 16:00."}{" "}
          <Link href="/news/real-madrid-alaves-saturday-night-sol" className="text-gold underline">
            Real Madrid v Alavés: Saturday night near Sol
          </Link>
        </p>
      </DateBound>
      {/* Arsenal v Manchester City, PL MW12 (premierleague.com API fixture 129033: Sun 29 Nov 2026 16:30 GMT = 17:30 Madrid, Emirates; DAZN): build-time date gate. */}
      <DateBound throughYmd="2026-11-29">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          Premier League: Arsenal v Manchester City, Sunday 29 November, 17:30 (Emirates Stadium), live near Sol. Open on Sundays from 16:00.{" "}
          <Link href="/news/arsenal-manchester-city-sunday-sol" className="text-gold underline">
            Arsenal v Man City: Sunday afternoon near Sol
          </Link>
        </p>
      </DateBound>
      {/* Getafe v Brighton + Real Madrid v Crvena Zvezda, visiting-fans articles (owner order 4 Nov 2026 via DG; uefa.com / euroleague.net): build-time date gates. */}
      <DateBound throughYmd="2026-11-05">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          UEFA Conference League: Getafe v Brighton, Thursday 5 November, 21:00 (Coliseum, Getafe), live on the big screen near Sol. We open at 18:00.{" "}
          <Link href="/news/getafe-brighton-thursday-night-sol" className="text-gold underline">
            Brighton fans in Madrid: Getafe v Brighton near Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-12">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          EuroLeague: Real Madrid v Crvena Zvezda, Thursday 12 November, 21:00 (Movistar Arena), live near Sol.{" "}
          <Link href="/news/real-madrid-crvena-zvezda-thursday-sol" className="text-gold underline">
            Crvena Zvezda in Madrid: Thursday night near Sol
          </Link>
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-13">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          EuroLeague: Panathinaikos v FC Barcelona, Friday 13 November, 20:15, live near Sol.
        </p>
      </DateBound>
      <DateBound throughYmd="2026-11-15">
        <NflSunday15NovWhatsOn locale="en" />
      </DateBound>
      {/* Spain v England, UEFA Nations League; Radar file verified UEFA; on La 1. Sunday doors 16:00–03:00. */}
      <DateBound throughYmd="2026-11-15">
        <p className="mb-6 text-sm text-cream-muted sm:text-base">
          UEFA Nations League: Spain v England, Sunday 15 November, 20:45 (Riyadh Air Metropolitano), on La 1, live on the big screen near Sol. Open on Sundays from 16:00 until 03:00. English fans: a meeting point near Sol. No reservations: first come, first served.{" "}
          <Link href="/news/spain-england-sunday-night-sol" className="text-gold underline">
            Spain v England: Sunday night in Sol
          </Link>
        </p>
      </DateBound>
      <div data-date-bound-wrap="">
        <DateBound throughYmd="2027-01-27">
          <p className="mb-6 text-sm text-cream-muted sm:text-base">
            UEFA Champions League (Wed 27 Jan 2027, 21:00): Atlético de Madrid v Fenerbahçe SK —{" "}
            <Link href="/news/atletico-madrid-fenerbahce-fans-meeting-point-sol" className="text-gold underline">
              meeting point guide near Sol (EN)
            </Link>
            {" · "}
            <Link href="/tr/atletico-madrid-fenerbahce-bulusma-noktasi-sol" className="text-gold underline">
              Türkçe buluşma noktası rehberi (TR)
            </Link>
            .
          </p>
        </DateBound>
      </div>
      <p className="mb-6 text-sm text-cream-muted sm:text-base">
        How the Confirmed label works on this list — Madrid time only, ask which
        game at the bar:{" "}
        <Link
          href="/how-whats-on-marks-confirmed-this-door"
          className="text-gold underline"
        >
          how What&apos;s On marks Confirmed at this door
        </Link>
        .
      </p>
      <WhatsOnEventsJsonLd locale="en" />
      <FixtureList locale="en" />
      <HowToGetHere locale="en" />

      <Section title="Live sports at O'Connell St">
        <p>
          O&apos;Connell St is an Irish pub by Puerta del Sol — Espoz y Mina 7.
          We put major live sport on our screens:
          football, NFL, basketball, rugby, Formula 1, tennis and more. See Today and the next 7 days on this page, or ask at the bar if you&apos;re
          looking for a specific game.
        </p>
        <p>
          Matchday plans? Here&apos;s how to{" "}
          <Link href="/watch-football-madrid" className="text-gold underline">
            watch football in Sol
          </Link>{" "}
          with us, with this week&apos;s confirmed games.
        </p>
        <p>
          <Link href="/sports" className="text-gold underline">
            Live sports near Puerta del Sol
          </Link>
          {" · "}
          <Link href="/nfl-madrid" className="text-gold underline">
            NFL in Madrid
          </Link>
        </p>
      </Section>


      <Section title="Thursday €1 shots">
        <p>
          {RECURRING.thursdayShots.en}{" "}
          <Link href="/thursday-1-euro-shots" className="text-gold underline">
            Thursday €1 shots
          </Link>
        </p>
      </Section>
    </PageShell>
  );
}
