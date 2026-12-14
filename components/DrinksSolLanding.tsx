import Link from "next/link";
import { DirectionsButton, HowToGetHere } from "@/components/HowToGetHere";
import { PageHero, Section } from "@/components/Prose";
import { ADDRESS, HOURS, SITE_NAME } from "@/lib/venue";

/**
 * Landing for the Search Sol ad group «Copas y pub irlandés en Sol»
 * (owner via DG, 7 Dec 2026 17:48). Drinks and Irish pub next to Puerta del
 * Sol, plus the Christmas «drinks after the office dinner» angle. No dinners,
 * food, menus, prices, promos, drink brands, TV channels or other bars.
 * Hours always come from lib/venue.ts (HOURS).
 */
export function DrinksSolLanding({ locale = "en" }: { locale?: "en" | "es" }) {
  const isEs = locale === "es";
  const lines = isEs ? HOURS.linesEs : HOURS.linesEn;
  return (
    <>
      <PageHero
        eyebrow={isEs ? "Copas · Puerta del Sol" : "Drinks · Puerta del Sol"}
        title={
          isEs
            ? "Copas y pub irlandés junto a Sol"
            : "Drinks and an Irish pub next to Sol"
        }
        lead={
          isEs
            ? `¿Dónde tomar algo en el centro de Madrid? ${SITE_NAME} es un pub irlandés en ${ADDRESS.street}, a un paso de la Puerta del Sol, abierto hasta las 03:00 o las 03:30.`
            : `Looking for drinks in central Madrid? ${SITE_NAME} is an Irish pub at ${ADDRESS.street}, a few steps from Puerta del Sol, open until 03:00 or 03:30.`
        }
      />
      <p className="mb-10">
        <DirectionsButton locale={locale} />
      </p>

      <Section title={isEs ? "Copas en el centro, junto a Sol" : "Drinks in the centre, next to Sol"}>
        {isEs ? (
          <>
            <p>
              Cervezas, copas y ambiente de pub irlandés en plena zona de Sol:
              para quedar con amigos, tomar algo antes de salir o seguir la
              noche sin alejarte del centro.
            </p>
            <p>
              Muchas noches hay deporte en directo en las pantallas; los
              partidos de la semana están en la{" "}
              <Link href="/es/whats-on" className="text-gold underline">
                agenda
              </Link>
              .
            </p>
          </>
        ) : (
          <>
            <p>
              Beers, drinks and an Irish pub atmosphere right by Sol: meet
              friends, have a drink before heading out, or keep the night going
              without leaving the centre.
            </p>
            <p>
              Many nights there is live sport on the screens; this week&apos;s
              matches are on{" "}
              <Link href="/whats-on" className="text-gold underline">
                What&apos;s On
              </Link>
              .
            </p>
          </>
        )}
      </Section>

      <Section title={isEs ? "Ven con tu grupo" : "Bring your group"}>
        {isEs ? (
          <p>
            Ven con tu grupo de amigos o del trabajo a tomar algo en pleno
            centro, junto a la Puerta del Sol, y seguid la noche hasta las
            03:00 o las 03:30.
          </p>
        ) : (
          <p>
            Bring your group of friends or colleagues for drinks right in the
            centre, next to Puerta del Sol, and keep the night going until
            03:00 or 03:30.
          </p>
        )}
      </Section>

      <Section
        title={
          isEs
            ? "Navidad: copas después de la cena de empresa"
            : "Christmas: drinks after the office Christmas dinner"
        }
      >
        {isEs ? (
          <>
            <p>
              ¿Cena de empresa por el centro? Cuando terminéis, venid a tomar
              las copas a {SITE_NAME}, en {ADDRESS.street}, a pocos minutos a
              pie de la Puerta del Sol, y seguid la noche en el centro.
            </p>
            <p>
              De domingo a jueves abrimos hasta las 03:00, y viernes y sábado
              hasta las 03:30.
            </p>
          </>
        ) : (
          <>
            <p>
              Office Christmas dinner in the centre? When it&apos;s over, come
              for drinks at {SITE_NAME}, {ADDRESS.street}, a few minutes&apos;
              walk from Puerta del Sol, and keep the night going in the centre.
            </p>
            <p>
              We are open until 03:00 Sunday to Thursday, and until 03:30 on
              Fridays and Saturdays.
            </p>
          </>
        )}
      </Section>

      <Section title={isEs ? "Horario" : "Opening hours"}>
        <ul className="list-disc space-y-1 pl-5" data-oc-hours="">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <p>
          {isEs ? "Dirección" : "Address"}: {ADDRESS.full}.
        </p>
        <p>
          <DirectionsButton locale={locale} />
        </p>
      </Section>

      <HowToGetHere locale={locale} />

      <Section title={isEs ? "Preguntas frecuentes" : "FAQ"}>
        {isEs ? (
          <>
            <h3 className="font-semibold">¿Dónde tomar copas en Madrid centro?</h3>
            <p>
              En {SITE_NAME}, {ADDRESS.full}: un pub irlandés que sale del
              extremo este de la Puerta del Sol por la Calle de Espoz y Mina.
              Copas después de una cena de grupo o una cena de empresa, hasta
              las {HOURS.monThu.close} entre semana y las {HOURS.fri.close} el
              viernes.
            </p>
            <h3 className="font-semibold">¿Dónde tomar algo cerca de Sol?</h3>
            <p>
              En {SITE_NAME}, {ADDRESS.full}: un pub irlandés que sale del
              extremo este de la Puerta del Sol por la Calle de Espoz y Mina.
            </p>
            <h3 className="font-semibold">¿Hasta qué hora abrís?</h3>
            <p>{HOURS.summaryEs}.</p>
          </>
        ) : (
          <>
            <h3 className="font-semibold">Where can I get drinks in Madrid centre?</h3>
            <p>
              At {SITE_NAME}, {ADDRESS.full}: an Irish pub on Calle de Espoz y
              Mina, which leaves the east end of Puerta del Sol. Drinks after a
              group dinner or an office dinner, until {HOURS.monThu.close} on
              weeknights and {HOURS.fri.close} on Friday.
            </p>
            <h3 className="font-semibold">Where can I get a drink near Sol?</h3>
            <p>
              At {SITE_NAME}, {ADDRESS.full}: an Irish pub on Calle de Espoz y
              Mina, which leaves the east end of Puerta del Sol.
            </p>
            <h3 className="font-semibold">How late are you open?</h3>
            <p>{HOURS.summaryEn}.</p>
          </>
        )}
        <p>
          {isEs ? (
            <>
              Más:{" "}
              <Link href="/es/location" className="text-gold underline">
                Ubicación
              </Link>
              {" · "}
              <Link href="/es/erasmus" className="text-gold underline">
                Erasmus
              </Link>
              {" · "}
              <Link href="/es/about" className="text-gold underline">
                Sobre nosotros
              </Link>
            </>
          ) : (
            <>
              More:{" "}
              <Link href="/location" className="text-gold underline">
                Location
              </Link>
              {" · "}
              <Link href="/erasmus" className="text-gold underline">
                Erasmus
              </Link>
              {" · "}
              <Link href="/about" className="text-gold underline">
                About
              </Link>
            </>
          )}
        </p>
      </Section>
    </>
  );
}
