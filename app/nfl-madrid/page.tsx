import Link from "next/link";
import { HowToGetHere } from "@/components/HowToGetHere";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { PageShell } from "@/components/PageShell";
import { SportsPageWayfinding } from "@/components/SportsPageWayfinding";
import { PageHero, Section } from "@/components/Prose";
import { buildMetadata } from "@/lib/seo";
import { BAR_MAPS } from "@/lib/after-game-sunday-8-nov";
import { ADDRESS, HOURS } from "@/lib/venue";
import { agendaBuildNow, madridTodayYmd } from "@/lib/fixtures";

export const metadata = buildMetadata({
  title: "NFL bar Madrid: watch NFL near Sol | O'Connell St",
  description:
    "NFL bar Madrid and Irish pub by Puerta del Sol: watch NFL Madrid at O'Connell's, Espoz y Mina 7. Sports bar Sol Madrid. Ask which game is on.",
  path: "/nfl-madrid",
});

const faq = [
  {
    q: "Where can I watch NFL Madrid?",
    a: "At this NFL bar Madrid: O'Connell St, Calle de Espoz y Mina 7, a short walk from Puerta del Sol. Watch NFL Madrid on the screens when we are showing it. Ask which game is on. GET DIRECTIONS is the Maps pin for this listing.",
  },
  {
    q: "Do you show American football?",
    a: "Yes, when we are showing it. European football comes first at O'Connell St, and every confirmed game is listed on What's On with the Madrid time.",
  },
  {
    q: "Do you show every game?",
    a: "No. Some kickoffs fall after closing time in Madrid, and we only list a game once the screening is confirmed. Screens and slots are shared across the afternoon and night — check What's On or ask at the bar for a particular game.",
  },
  {
    q: "Is O'Connell St near the Bernabéu?",
    a: "We are in the city centre, near Sol, not by the stadium. The metro from Sol makes it an easy stop before or after a day in central Madrid.",
  },
  {
    q: "What time do you open on Sunday?",
    a: "Usual Sundays open at 16:00 and close at 03:00.",
  },
];

const SIBLINGS = [
  {
    name: "O'Connell St",
    address: "Calle de Espoz y Mina, 7, 28012 Madrid",
    maps: BAR_MAPS.oconnells,
    web: "https://oconnellsmadrid.es/",
    note: "This NFL bar Madrid — Irish pub and sports bar by Puerta del Sol.",
  },
  {
    name: "Dubliners",
    address: "Calle de Espoz y Mina, 7, 28012 Madrid",
    maps: BAR_MAPS.dubliners,
    web: "https://dublinersmadrid.es/",
    note: "Irish pub in the same street / building as O'Connell St.",
  },
  {
    name: "O'Reilly's Restaurant Bar",
    address: "Pasaje de Matheu, 4, 28012 Madrid",
    maps: BAR_MAPS.oreillys,
    web: "https://oreillys-restaurant-bar.localo.site/",
    note: "Restaurant-bar a short walk from Sol.",
  },
  {
    name: "Four Corner",
    address: "Calle de la Victoria, 6, 28012 Madrid",
    maps: BAR_MAPS.fourCorner,
    web: null as string | null,
    note: "Open from 14:00 until late · sports screens. Ask which game is on.",
  },
] as const;

export default function NflMadridPage() {
  return (
    <PageShell locale="en" altLangHref="/es/nfl-madrid">
      <PageHero
        eyebrow="NFL near Puerta del Sol · Espoz y Mina 7"
        title="Watch NFL Madrid at this Irish pub near Sol"
        lead="O'Connell St at Espoz y Mina 7, by Puerta del Sol, puts NFL on the screens when we are showing it, alongside European football. Independent Irish pub and sports bar; usual Sundays open at 16:00. Confirmed games, with Madrid times, are on What's On. Ask which game is on."
      />
      <InteriorPhoto
        src="/images/interior/sports-aisle.webp"
        alt="TVs along the sports area at O'Connell St near Sol"
        position="object-[center_35%]"
      />
      <Section title="NFL bar Madrid">
        <p>
          O&apos;Connell St sits on {ADDRESS.street}, a short walk from Puerta
          del Sol. This NFL bar Madrid is an Irish pub and sports bar with live
          sport and an international crowd — a meeting point for fans who want
          to watch NFL Madrid near Sol before the game, after the game, and
          through Sunday football. Four Corner on Victoria 6 is open from 14:00,
          with sports screens.
        </p>
        <p>
          European football is our everyday plan — this Irish pub is also a
          Premier League pub in Madrid, and those kickoffs sit alongside NFL,
          not instead of it. American football, basketball, rugby and Formula 1
          go on when we are showing them. Confirmed games for the next 7 days,
          with Madrid times, are on{" "}
          <Link href="/whats-on" data-event="whats_on" className="text-cream underline">
            What&apos;s On
          </Link>
          {" · "}
          <Link href="/premier-league" className="text-cream underline">
            Premier League
          </Link>
          .
        </p>
        {/* NFL Week 14 Sunday 13 Dec (nfl.com week-14, Madrid 19:00/22:05/22:25). Article 8 Dec 2026. Build-time gate. */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-13" ? (
          <p>
            <strong>Week 14, Sunday 13 December (Madrid time):</strong> 19:00
            early games incl. Chiefs at Bengals, 22:05 Chargers at Raiders,
            22:25 Giants at Seahawks and Rams at 49ers — live on our screens.{" "}
            <Link href="/news/nfl-week-14-sunday-plan-sol" className="text-cream underline">
              NFL Week 14: Sunday plan near Sol
            </Link>
            {" · "}
            <Link href="/news/chiefs-bengals-fans-meeting-point-sol" className="text-cream underline">
              Chiefs and Bengals fans' meeting point
            </Link>
            {" · "}
            <Link href="/news/nfl-week-14-late-games-sunday-sol" className="text-cream underline">
              Late games 22:05 and 22:25: fans' meeting point
            </Link>
            {" · "}
            <Link href="/news/nfl-week-14-first-nfl-sunday-guide-sol" className="text-cream underline">
              Your first NFL Sunday: newcomer's guide
            </Link>
            {" · "}
            <Link href="/news/eagles-colts-fans-meeting-point-sol" className="text-cream underline">
              Colts at Eagles: fans' meeting point
            </Link>
            {" · "}
            <Link href="/news/nfl-week-14-americans-in-madrid-sunday-sol" className="text-cream underline">
              Americans in Madrid: NFL Sunday in Madrid time
            </Link>
          </p>
        ) : null}
        {/* NFL Week 15 Sunday 20 Dec (nfl.com week-15, Madrid 19:00/22:05/22:25; Sat 19 23:00). Article 11 Dec 2026. Build-time gate. */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-20" ? (
          <p>
            <strong>Week 15, Sunday 20 December (Madrid time):</strong> eight
            games at 19:00 incl. Ravens at Steelers, 22:05 Jets at Cardinals,
            22:25 Cowboys at Rams and Broncos at Raiders; Saturday 19 at 23:00,
            Seahawks at Eagles — live on our screens.{" "}
            <Link href="/news/nfl-week-15-sunday-plan-sol" className="text-cream underline">
              NFL Week 15: Sunday plan near Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-week-15-saturday-night-double-sol" className="text-cream underline">
              NFL Week 15 Saturday night: Seahawks–Eagles and Bears–Bills
            </Link>
            {" · "}
            <Link href="/news/nfl-week-15-late-games-sunday-sol" className="text-cream underline">
              NFL Week 15 late games 22:05 &amp; 22:25: Cowboys–Rams, Broncos–Raiders
            </Link>
            {" · "}
            <Link href="/news/nfl-week-15-americans-in-madrid-sol" className="text-cream underline">
              Americans in Madrid: NFL Week 15 meeting point near Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-week-15-tonight-weekend-plan-sol" className="text-cream underline">
              Tonight &amp; tomorrow: Sat 19 &amp; Sun 20 Dec plan
            </Link>
          </p>
        ) : null}
        {/* NFL Week 16 (Christmas week): nfl.com by-week/week-16 read 16 Dec 2026 ~10:20 Madrid, ET+6. Sat 26 22:30 Bengals at Colts, Sun 27 02:00 Commanders at Vikings (Sat close 03:30), Sun 27 19:00 x6, 22:05, 22:25. Fri 25 games only as already listed in lib/fixtures (DG decides 24/25 Dec hours). Not announced (kick-off <60 min before close or hours not fixed): Texans-Eagles Fri 02:15, Rams-Seahawks Sat 02:15, SNF Mon 02:20, MNF Tue 02:15. Article 16 Dec 2026 (T-9). */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-27" ? (
          <p>
            <strong>Week 16, Christmas week (Madrid time):</strong> Saturday 26
            December 22:30 Bengals at Colts; Sunday 27 December six games at
            19:00, 22:05 Titans at Raiders, 22:25 49ers at Chiefs — live on our
            screens.{" "}
            <Link href="/news/nfl-week-16-christmas-in-madrid-sol" className="text-cream underline">
              NFL Week 16: Christmas in Madrid, Sat 26 and Sun 27 Dec
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-post-christmas-weekend-sol" className="text-cream underline">
              Post-Christmas weekend: Sat 26 &amp; Sun 27 Dec
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-sunday-27-december-sol" className="text-cream underline">
              Sunday 27 Dec: 19:00 games to 49ers–Chiefs 22:25
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-us-fans-madrid-time-zones-sol" className="text-cream underline">
              US fans in Madrid: Week 16 ET/PT to Madrid time guide
            </Link>
            {" · "}
            <Link href="/news/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol" className="text-cream underline">
              Christmas Day Fri 25 Dec meeting point: Packers–Bears 19:00 &amp; Bills–Broncos 22:30
            </Link>
            {" · "}
            <Link href="/news/nfl-christmas-day-arrival-metro-sol" className="text-cream underline">
              Christmas Day Fri 25 Dec: arrival times &amp; how to get here from Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-christmas-night-bills-broncos-rams-seahawks-sol" className="text-cream underline">
              Christmas night Fri 25 Dec: Bills–Broncos 22:30 &amp; Rams–Seahawks 02:15
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-saturday-arrival-plan-sol" className="text-cream underline">
              Sat 26 Dec NFL near Sol: arrival times & evening plan (Bengals–Colts 22:30, Commanders–Vikings 02:00)
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-saturday-tonight-live-sol" className="text-cream underline">
              NFL live tonight Sat 26 Dec: Bengals–Colts 22:30 &amp; Commanders–Vikings 02:00
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-sunday-arrival-plan-sol" className="text-cream underline">
              Sun 27 Dec NFL near Sol: arrival times &amp; evening plan (19:00 to 49ers–Chiefs 22:25)
            </Link>
            {" · "}
            <Link href="/news/nfl-christmas-day-tonight-game-day-sol" className="text-cream underline">
              Christmas Day live today Fri 25 Dec (16:00–03:30)
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-49ers-chiefs-late-window-sol" className="text-cream underline">
              Sun 27 Dec late window: Titans–Raiders 22:05 &amp; 49ers–Chiefs 22:25
            </Link>
            {" · "}
            <Link href="/news/nfl-week-16-saturday-night-sol" className="text-cream underline">
              Saturday night Sat 26 Dec: Bengals–Colts 22:30 &amp; Commanders–Vikings 02:00
            </Link>
          </p>
        ) : null}
        {madridTodayYmd(agendaBuildNow()) <= "2027-01-03" ? (
          <p>
            <strong>Week 17, New Year&apos;s Sunday 3 January (Madrid time):</strong>{" "}
            eight games at 19:00 incl. Giants at Cowboys and Bills at Dolphins, 22:05
            Raiders at Cardinals, 22:25 Lions at Bears — live on our screens.{" "}
            <Link href="/news/nfl-week-17-new-year-sunday-sol" className="text-cream underline">
              NFL Week 17: New Year&apos;s Sunday near Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-early-sunday-games-19h-sol" className="text-cream underline">
              Early window 19:00: eight confirmed games
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-saturday-night-full-schedule-sol" className="text-cream underline">
              Full confirmed schedule &amp; Sat 2 Jan night
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-sunday-american-expats-madrid-sol" className="text-cream underline">
              NFL Sunday 3 January for Americans in Madrid
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-sunday-for-football-fans-sol" className="text-cream underline">
              NFL Week 17 for football fans: Sunday 3 January
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-watching-solo-weekend-sol" className="text-cream underline">
              Watching NFL Week 17 on your own? Saturday and Sunday near Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-division-rivalries-weekend-sol" className="text-cream underline">
              NFL Week 17: the division rivalries to follow this weekend
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-sunday-defence-special-teams-watching-guide-sol" className="text-cream underline">
              NFL Week 17 on Sunday: follow the defence and special teams
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-sunday-mixed-fans-groups-sol" className="text-cream underline">
              NFL Sun 3 Jan: guide for friends supporting different teams
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-saturday-beginners-guide-sol" className="text-cream underline">
              New to the NFL? Saturday 2 Jan beginners&apos; guide near Sol
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-eagles-49ers-late-sunday-sol" className="text-cream underline">
              Sun 3 Jan night: Eagles–49ers 22:25 &amp; Broncos–Patriots 02:20
            </Link>
            {" · "}
            <Link href="/news/nfl-week-17-lions-bears-late-games-sol" className="text-cream underline">
              Late window: Raiders–Cardinals 22:05 &amp; Lions–Bears 22:25
            </Link>
          </p>
        ) : null}
      </Section>
      {/* Four bars near Sol — hub LIVE (DG 6 Nov). */}
      <div id="four-bars">
        <Section title="Four bars near Sol">
          <p>
            Four sibling venues sit within a few minutes of Puerta del Sol —
            Dubliners, O&apos;Connell St, O&apos;Reilly&apos;s and Four Corner.
            Different rooms around the same square. Start from the shared guide:{" "}
            <a
              href="https://dublinersmadrid.es/4-bars-one-fan-weekend/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              4 bars, one fan weekend
            </a>
            .
          </p>
          <ul className="mt-3 space-y-3">
            {SIBLINGS.map((s) => (
              <li key={s.name} className="border-l border-gold/40 pl-3">
                <p className="font-semibold text-cream">{s.name}</p>
                <p className="text-sm text-cream-muted">{s.address}</p>
                <p className="text-sm text-cream-muted">{s.note}</p>
                <p className="text-sm">
                  <a
                    href={s.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-event="directions"
                    className="text-cream underline"
                  >
                    GET DIRECTIONS
                  </a>
                  {s.web ? (
                    <>
                      {" · "}
                      <a
                        href={s.web}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cream underline"
                      >
                        Web
                      </a>
                    </>
                  ) : null}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-cream">
            Prefer the overview of all four rooms around Sol? See{" "}
            <a
              href="https://dublinersmadrid.es/4-bars-one-fan-weekend/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              MEET US NEAR SOL
            </a>{" "}
            — addresses, maps and how the venues sit around Sol.
          </p>
        </Section>
      </div>
      <HowToGetHere locale="en" />
      <SportsPageWayfinding locale="en" currentPath="/nfl-madrid" />
      <Section title="Find us">
        <p>
          {ADDRESS.full}. {HOURS.summaryEn}.
        </p>
        <p>
          <a
            href={BAR_MAPS.oconnells}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-cream underline"
          >
            GET DIRECTIONS
          </a>
          {" · "}
          <a
            href={BAR_MAPS.oconnells}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream underline"
          >
            FIND US
          </a>
          {" · "}
          <Link href="/location" className="text-cream underline">
            Location
          </Link>
          {" · "}
          <Link href="/whats-on" className="text-cream underline">
            What&apos;s On
          </Link>
        </p>
      </Section>
      <Section title="FAQ">
        {faq.map((f) => (
          <div key={f.q}>
            <h3 className="font-semibold">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </Section>
    </PageShell>
  );
}
