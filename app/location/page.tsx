import Link from "next/link";
import { InteriorPhoto } from "@/components/InteriorPhoto";
import { LocaloFindUs } from "@/components/LocaloFindUs";
import { PageShell } from "@/components/PageShell";
import { PageHero, Section } from "@/components/Prose";
import { Saturday28NovOpeningNotice } from "@/components/Saturday28NovOpeningNotice";
import { VenueHero } from "@/components/VenueHero";
import { BAR_MAPS } from "@/lib/after-game-sunday-8-nov";
import { LISTING_NUMBER_SEVEN_PATHS } from "@/lib/listing-number-seven-pin";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { hubWebPageJsonLd } from "@/lib/jsonld";
import {
  ADDRESS,
  HOURS,
  PUBLIC_EMAIL,
  PUBLIC_EMAIL_MAILTO,
  SITE_NAME,
} from "@/lib/venue";

export const metadata = buildMetadata({
  title: "Irish pub Madrid — irish bar Puerta del Sol",
  description:
    "Irish pub Madrid at Espoz y Mina 7 — irish bar Puerta del Sol by Sol. Sports bar. GET DIRECTIONS on the O'Connell St Maps pin.",
  path: "/location",
});

export default function LocationPage() {
  return (
    <PageShell locale="en" altLangHref="/es/location">
      <JsonLd
        data={hubWebPageJsonLd({
          path: "/location",
          name: "Irish pub Madrid — irish bar Puerta del Sol: O'Connell St",
          description:
            "Irish pub Madrid: O'Connell St at Espoz y Mina 7, steps from Puerta del Sol — irish bar and sports bar with live sport when confirmed.",
          locale: "en",
        })}
      />
      <PageHero
        eyebrow="Irish pub · sports bar · Puerta del Sol"
        title={`How to get to this Irish pub near Sol — ${SITE_NAME}`}
        lead={`${ADDRESS.full} — Irish pub and sports bar, a short walk from Puerta del Sol. Confirmed live sport is on What's On.`}
      />
      <VenueHero
        variant="secondary"
        alt="O'Connell St on Calle de Espoz y Mina near Puerta del Sol"
        className="mb-10"
      />
      <Section title="Irish pub Madrid · irish bar Puerta del Sol">
        <p>
          Searches for an irish pub Madrid or an irish bar Puerta del Sol should
          use this listing at {ADDRESS.full}: Irish pub and sports bar a short
          walk from the square, with confirmed football on{" "}
          <Link href="/whats-on" className="text-cream underline">
            What&apos;s On
          </Link>
          . For Premier weekends:{" "}
          <Link href="/premier-league" className="text-cream underline">
            Premier League pub Madrid
          </Link>
          {" · "}
          <Link href="/watch-football-madrid" className="text-cream underline">
            watch football in Sol
          </Link>
          {" · "}
          <Link href="/champions-league" className="text-cream underline">
            Watch Champions League Madrid
          </Link>
          .
        </p>
        <p>
          O&apos;Connell St is an Irish pub in Madrid, at Espoz y
          Mina 7, steps from Sol, with live sport on our screens when
          What&apos;s On marks it Confirmed. The address, opening hours and
          the Maps pin are on this page.
        </p>
      </Section>
      <Section title="Address & hours">
        <p>{ADDRESS.full}</p>
        <p>
          <a
            href={PUBLIC_EMAIL_MAILTO}
            data-event="email_click"
            className="text-cream underline"
          >
            {PUBLIC_EMAIL}
          </a>
          {" · "}
          <a href="/contact" className="text-cream underline">
            Contact
          </a>
        </p>
        <ul className="list-none space-y-1">
          {HOURS.linesEn.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <Saturday28NovOpeningNotice locale="en" />
        <p>
          <a
            href={BAR_MAPS.oconnells}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="inline-flex rounded-md bg-pub-green px-4 py-2 font-semibold text-cream hover:bg-pub-green-light"
          >
            GET DIRECTIONS
          </a>
        </p>
      </Section>
      <InteriorPhoto
        src="/images/interior/stairs-levels.webp"
        alt="Stairs between floors at O'Connell St Irish pub near Sol"
        position="object-[center_40%]"
      />
      <Section title="Getting here from Puerta del Sol">
        <p>
          The nearest station is Sol (Metro and Cercanías), which comes out
          right on Puerta del Sol. From the square, head for Calle de Espoz y
          Mina and look for number 7: a red facade with gold O&apos;CONNELL ST.
          lettering above the door.
        </p>
        <p>
          Not sure of the way? GET DIRECTIONS above is the Maps pin for this
          Irish pub listing, so you can follow the route from wherever you are
          in the centre.
        </p>
        <p>
          Last metres from the Sol clock to the gold lettering on this door:{" "}
          <Link
            href="/last-metres-sol-clock-to-gold-lettering-this-door"
            className="text-cream underline"
          >
            Sol clock to gold lettering
          </Link>
          . Two Irish pub listings can share number 7 in Maps — football at this
          door needs the{" "}
          <Link href={LISTING_NUMBER_SEVEN_PATHS.en} className="text-cream underline">
            O&apos;Connell St pin on this listing
          </Link>
          , not another saved place on the same street number.
        </p>
        <p>
          Aim for Puerta del Sol, then walk to Calle de Espoz y Mina. Confirmed
          games for the next 7 days, with Madrid times, are on{" "}
          <Link href="/whats-on" className="text-cream underline">
            What&apos;s On
          </Link>
          . Ask which game is on. See{" "}
          <Link href="/nfl-madrid" className="text-cream underline">
            NFL bar Madrid
          </Link>
          .
        </p>
        <p>
          <Link href="/whats-on" className="text-cream underline">
            What&apos;s On
          </Link>
          {" · "}
          <Link href="/sports" className="text-cream underline">
            Sports
          </Link>
          {" · "}
          <Link href="/sports-bar-sol" className="text-cream underline">
            Sports bar in Sol
          </Link>
          {" · "}
          <Link href="/thursday-1-euro-shots" className="text-cream underline">
            Thursday €1
          </Link>
        </p>
      </Section>
      <LocaloFindUs locale="en" />
      <Section title="Opening hours">
        <p>
          We open every day: from {HOURS.monThu.open} Monday to Thursday, from{" "}
          {HOURS.fri.open} on Friday, from {HOURS.sat.open} on Saturday, and from {HOURS.sun.open}{" "}
          on Sunday. We close at {HOURS.monThu.close} from Sunday to Thursday
          and at {HOURS.fri.close} on Friday and Saturday nights.
        </p>
      </Section>
    </PageShell>
  );
}
