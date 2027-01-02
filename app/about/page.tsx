import Link from "next/link";
import { FeaturedMention } from "@/components/FeaturedMention";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { aboutPageJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";
import { ADDRESS, HOURS, MAPS_URL, SITE_NAME } from "@/lib/venue";

export const metadata = buildMetadata({
  title: "About O'Connell St Madrid — Irish pub for European football at Sol",
  description:
    "About O'Connell St: Irish pub at Calle de Espoz y Mina 7, near Puerta del Sol. Premier League, Champions League and LaLiga on the screens when confirmed.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell locale="en" altLangHref="/es/about">
      <JsonLd data={aboutPageJsonLd("en")} />
      <PageHero
        eyebrow="About"
        title={`About ${SITE_NAME} Madrid`}
        lead="An Irish pub a short walk from Puerta del Sol, where European football is the main event on the screens. Open every day from 18:00 Mon–Thu, 16:00 Fri, 16:00 Sat and 16:00 Sun."
      />
      <InteriorPhoto
        src="/images/interior/about-salon.webp"
        alt="Tables and wall TVs in the seating area at O'Connell St near Sol"
        position="object-center"
      />
      <Section title="Who we are">
        <p>
          {SITE_NAME} is an Irish pub and sports bar at {ADDRESS.full}, in the
          centre of Madrid. Puerta del Sol is a short walk away. You will know
          the building by its red facade with gold O&apos;CONNELL ST. lettering
          above the door.
        </p>
        <p>
          Inside there is a long wooden bar with beer taps, barrel seating,
          tables under wall TVs and stairs between floors. The crowd is a mix of
          people from Madrid, students and visitors from all over.
        </p>
      </Section>
      <Section title="European football at Sol">
        <p>
          Football is the heart of the place. We show the Premier League, the
          UEFA Champions League and LaLiga on the screens when the screening is
          confirmed. On big European nights it&apos;s an Irish pub near Sol to meet up
          before the match, and to watch it live.
        </p>
        <p>
          English-speaking match talk at an independent Irish pub off Sol — not
          a student-bar script:{" "}
          <Link
            href="/english-football-talk-independent-pub-off-sol-this-door"
            className="text-cream underline"
          >
            English football talk at this door
          </Link>
          . Other sport goes on too when it is shown: American football, NBA,
          rugby, Formula 1 and tennis. Every confirmed match is listed on{" "}
          <Link href="/whats-on" className="text-cream underline">
            What&apos;s On
          </Link>{" "}
          for the next 7 days, always in Madrid time. If a game is not there
          yet, ask at the bar.
        </p>
        <p>
          A typical week: the Premier League plays mostly on Saturdays and
          Sundays, from early afternoon Madrid time. Champions League nights
          are Tuesdays and Wednesdays, with evening kick-offs. LaLiga spreads
          its games across the weekend, from lunchtime to late evening. When
          matches overlap, What&apos;s On shows which ones are confirmed for the
          pub, and the listing is rebuilt every morning so it follows the
          latest confirmed schedule.
        </p>
        <p>
          More on the football:{" "}
          <Link href="/premier-league" className="text-cream underline">
            Premier League pub Madrid
          </Link>
          {" · "}
          <Link href="/champions-league" className="text-cream underline">
            Watch Champions League Madrid
          </Link>
          {" · "}
          <Link href="/watch-football-madrid" className="text-cream underline">
            Watch football in Madrid
          </Link>
        </p>
      </Section>
      <Section title="Opening hours">
        <ul className="list-none space-y-1">
          {HOURS.linesEn.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p>
          We open in the afternoon and stay open late, every day of the week,
          so evening kick-offs and late games fit easily.
        </p>
      </Section>
      <Section title="Food">
        <p>
          The{" "}
          <Link href="/menu" className="text-cream underline">
            menu
          </Link>{" "}
          has tapas and raciones to share, rice dishes, burgers, pizza and an
          Irish breakfast, so you can eat during the match.
        </p>
      </Section>
      <Section title="How to find us">
        <p>
          Take Metro or Cercanías to Sol, walk from the square to Calle de Espoz
          y Mina and look for number 7.{" "}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-cream underline"
          >
            Google Maps
          </a>{" "}
          opens our listing directly. For questions about a match night or a
          group, write to us through the{" "}
          <Link href="/contact" className="text-cream underline">
            contact form
          </Link>
          .
        </p>
        <p>
          <Link href="/location" className="text-cream underline">
            Irish pub Madrid: location
          </Link>
          {" · "}
          <Link href="/sports" className="text-cream underline">
            Live sports near Puerta del Sol
          </Link>
          {" · "}
          <Link href="/erasmus" className="text-cream underline">
            International crowd
          </Link>
          {" · "}
          <Link href="/drinks-sol" className="text-cream underline">
            Drinks near Sol
          </Link>
        </p>
      </Section>
      <FeaturedMention locale="en" />
    </PageShell>
  );
}
