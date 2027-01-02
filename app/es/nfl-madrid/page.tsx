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
  title: "Bar NFL Madrid: ver la NFL cerca de Sol | O'Connell St",
  description:
    "Bar NFL Madrid y pub irlandés junto a Puerta del Sol: ver la NFL en Madrid en O'Connell's, Espoz y Mina 7. Pregunta qué partido echan.",
  path: "/es/nfl-madrid",
  locale: "es",
});

const faq = [
  {
    q: "¿Dónde ver la NFL en Madrid?",
    a: "En este bar NFL Madrid: O'Connell St, Calle de Espoz y Mina 7, a un paso de Puerta del Sol. Ver la NFL en Madrid en pantallas cuando lo emitimos. Pregunta qué partido echan. CÓMO LLEGAR es el pin Maps de esta ficha.",
  },
  {
    q: "¿Ponéis fútbol americano?",
    a: "Sí, cuando lo emitimos. En O'Connell St el fútbol europeo va primero, y cada partido confirmado aparece en la Agenda con la hora de Madrid.",
  },
  {
    q: "¿Ponéis todos los partidos?",
    a: "No. Algunos empiezan después del cierre en horario de Madrid, y solo anunciamos un partido cuando la emisión está confirmada. Las pantallas se reparte entre la tarde y la noche: mira la Agenda o pregunta en la barra si buscas uno concreto.",
  },
  {
    q: "¿Estáis cerca del Bernabéu?",
    a: "Estamos en el centro, junto a Sol, no al lado del estadio. En metro desde Sol es fácil pasar por aquí antes o después de un día por el centro.",
  },
  {
    q: "¿A qué hora abrís el domingo?",
    a: "Los domingos habituales abrimos a las 16:00 y cerramos a las 03:00.",
  },
];

const SIBLINGS = [
  {
    name: "O'Connell St",
    address: "Calle de Espoz y Mina, 7, 28012 Madrid",
    maps: BAR_MAPS.oconnells,
    web: "https://oconnellsmadrid.es/",
    note: "Este bar NFL Madrid — pub irlandés y bar deportivo junto a Puerta del Sol.",
  },
  {
    name: "Dubliners",
    address: "Calle de Espoz y Mina, 7, 28012 Madrid",
    maps: BAR_MAPS.dubliners,
    web: "https://dublinersmadrid.es/",
    note: "Pub irlandés en la misma calle / edificio que O'Connell St.",
  },
  {
    name: "O'Reilly's Restaurant Bar",
    address: "Pasaje de Matheu, 4, 28012 Madrid",
    maps: BAR_MAPS.oreillys,
    web: "https://oreillys-restaurant-bar.localo.site/",
    note: "Restaurante-bar a un paso de Sol.",
  },
  {
    name: "Four Corner",
    address: "Calle de la Victoria, 6, 28012 Madrid",
    maps: BAR_MAPS.fourCorner,
    web: null as string | null,
    note: "Abierto desde las 14:00 hasta la madrugada · pantallas de deporte. Pregunta qué partido echan.",
  },
] as const;

export default function NflMadridPageEs() {
  return (
    <PageShell locale="es" altLangHref="/nfl-madrid">
      <PageHero
        eyebrow="NFL junto a la Puerta del Sol · Espoz y Mina 7"
        title="Ver la NFL en Madrid en este pub irlandés junto a Sol"
        lead="O'Connell St, en Espoz y Mina 7, junto a la Puerta del Sol, pone la NFL en las pantallas cuando la emitimos, junto al fútbol europeo. Pub irlandés y bar deportivo independiente; los domingos habituales abrimos a las 16:00. Los partidos confirmados, en hora de Madrid, están en la Agenda. Pregunta qué partido echan."
      />
      <InteriorPhoto
        src="/images/interior/sports-aisle.webp"
        alt="Televisiones en la zona deportiva de O'Connell St cerca de Sol"
        position="object-[center_35%]"
      />
      <Section title="NFL bar Madrid">
        <p>
          O&apos;Connell St está en {ADDRESS.street}, a un paso de la Puerta del
          Sol. Este bar NFL Madrid es un pub irlandés y bar deportivo con
          deporte en directo y ambiente internacional — un punto de encuentro
          para ver la NFL en Madrid cerca de Sol antes del partido, después y
          durante toda la jornada del domingo. Four Corner en Victoria 6 está
          abierto desde las 14:00, con pantallas de deporte.
        </p>
        <p>
          El fútbol europeo es lo de cada día — este pub irlandés es también un
          pub de Premier League en Madrid, y esos saques van junto a la NFL, no
          en su lugar. El fútbol americano, el baloncesto, el rugby y la Fórmula
          1 se ponen cuando los emitimos. Los partidos confirmados de los
          próximos 7 días, en hora de Madrid, están en la{" "}
          <Link href="/es/whats-on" data-event="whats_on" className="text-cream underline">
            Agenda
          </Link>
          {" · "}
          <Link href="/es/premier-league" className="text-cream underline">
            Premier League
          </Link>
          .
        </p>
        {/* NFL semana 14, dom 13 dic (nfl.com week-14, Madrid 19:00/22:05/22:25). Artículo 8 dic 2026. Gate de build. */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-13" ? (
          <p>
            <strong>Semana 14, domingo 13 de diciembre (hora de Madrid):</strong>{" "}
            19:00 primera franja con Bengals–Chiefs, 22:05 Raiders–Chargers,
            22:25 Seahawks–Giants y 49ers–Rams — en directo en nuestras pantallas.{" "}
            <Link href="/es/noticias/nfl-semana-14-domingo-sol" className="text-cream underline">
              NFL semana 14: el plan del domingo en Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/aficion-chiefs-bengals-punto-encuentro-sol" className="text-cream underline">
              Afición de Chiefs y Bengals: punto de encuentro
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-14-partidos-de-la-noche-domingo-sol" className="text-cream underline">
              Partidos de la noche 22:05 y 22:25: punto de encuentro
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-14-primer-domingo-nfl-guia-sol" className="text-cream underline">
              Tu primer domingo de NFL: guía para recién llegados
            </Link>
            {" · "}
            <Link href="/es/noticias/aficion-eagles-colts-punto-encuentro-sol" className="text-cream underline">
              Afición de Eagles y Colts: punto de encuentro
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-14-estadounidenses-en-madrid-domingo-sol" className="text-cream underline">
              Estadounidenses en Madrid: el domingo de NFL en hora de Madrid
            </Link>
          </p>
        ) : null}
        {/* NFL semana 15, dom 20 dic (nfl.com week-15, Madrid 19:00/22:05/22:25; sáb 19 23:00). Artículo 11 dic 2026. Gate de build. */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-20" ? (
          <p>
            <strong>Semana 15, domingo 20 de diciembre (hora de Madrid):</strong>{" "}
            ocho partidos a las 19:00 con Steelers–Ravens, 22:05 Cardinals–Jets,
            22:25 Rams–Cowboys y Raiders–Broncos; el sábado 19 a las 23:00,
            Eagles–Seahawks — en directo en nuestras pantallas.{" "}
            <Link href="/es/noticias/nfl-semana-15-domingo-sol" className="text-cream underline">
              NFL semana 15: el plan del domingo en Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-15-noche-del-sabado-sol" className="text-cream underline">
              NFL semana 15, sábado noche: Eagles–Seahawks y Bills–Bears
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-15-partidos-noche-domingo-sol" className="text-cream underline">
              Partidos de la noche 22:05 y 22:25: Rams–Cowboys y Raiders–Broncos
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-15-estadounidenses-en-madrid-sol" className="text-cream underline">
              Estadounidenses en Madrid: punto de encuentro 19 y 20 dic
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-15-hoy-y-manana-sol" className="text-cream underline">
              Hoy y mañana: plan de partido 19 y 20 dic
            </Link>
          </p>
        ) : null}
        {/* NFL Week 16 (Christmas week): nfl.com by-week/week-16 read 16 Dec 2026 ~10:20 Madrid, ET+6. Sat 26 22:30 Bengals at Colts, Sun 27 02:00 Commanders at Vikings (Sat close 03:30), Sun 27 19:00 x6, 22:05, 22:25. Fri 25 games only as already listed in lib/fixtures (DG decides 24/25 Dec hours). Not announced (kick-off <60 min before close or hours not fixed): Texans-Eagles Fri 02:15, Rams-Seahawks Sat 02:15, SNF Mon 02:20, MNF Tue 02:15. Article 16 Dec 2026 (T-9). */}
        {madridTodayYmd(agendaBuildNow()) <= "2026-12-27" ? (
          <p>
            <strong>Semana 16, semana de Navidad (hora de Madrid):</strong> sábado 26
            de diciembre, 22:30 Colts–Bengals; domingo 27 de diciembre, seis
            partidos a las 19:00, 22:05 Raiders–Titans y 22:25 Chiefs–49ers — en
            directo en nuestras pantallas.{" "}
            <Link href="/es/noticias/nfl-semana-16-navidad-en-madrid-sol" className="text-cream underline">
              NFL semana 16: Navidad en Madrid, sáb 26 y dom 27 dic
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-finde-tras-navidad-sol" className="text-cream underline">
              Fin de semana tras Navidad: sáb 26 y dom 27 dic
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-domingo-27-diciembre-sol" className="text-cream underline">
              Domingo 27 dic: de las 19:00 a 49ers–Chiefs 22:25
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-horarios-eeuu-madrid-sol" className="text-cream underline">
              Aficionados de EE. UU. en Madrid: horarios ET/PT de la semana 16
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-navidad-packers-bears-bills-broncos-punto-encuentro-sol" className="text-cream underline">
              Punto de encuentro Navidad vie 25 dic: Packers–Bears 19:00 y Bills–Broncos 22:30
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-navidad-como-llegar-hora-sol" className="text-cream underline">
              Navidad vie 25 dic: a qué hora llegar y cómo llegar desde Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-noche-navidad-bills-broncos-rams-seahawks-sol" className="text-cream underline">
              Noche de Navidad vie 25 dic: Bills–Broncos 22:30 y Rams–Seahawks 02:15
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-sabado-llegada-plan-sol" className="text-cream underline">
              NFL sáb 26 dic junto a Sol: llegada y plan de noche (Bengals–Colts 22:30, Commanders–Vikings 02:00)
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-sabado-hoy-directo-sol" className="text-cream underline">
              NFL hoy en directo sáb 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-domingo-llegada-plan-sol" className="text-cream underline">
              NFL dom 27 dic junto a Sol: llegada y plan (19:00 a 49ers–Chiefs 22:25)
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-navidad-hoy-partidos-sol" className="text-cream underline">
              Hoy día de Navidad en directo vie 25 dic (16:00–03:30)
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-49ers-chiefs-noche-sol" className="text-cream underline">
              Franja nocturna dom 27 dic: Titans–Raiders 22:05 y 49ers–Chiefs 22:25
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-16-sabado-noche-sol" className="text-cream underline">
              Sábado noche 26 dic: Bengals–Colts 22:30 y Commanders–Vikings 02:00
            </Link>
          </p>
        ) : null}
        {madridTodayYmd(agendaBuildNow()) <= "2027-01-03" ? (
          <p>
            <strong>Semana 17, domingo de Año Nuevo 3 de enero (hora de Madrid):</strong>{" "}
            ocho partidos a las 19:00 con Cowboys–Giants y Dolphins–Bills, 22:05
            Cardinals–Raiders y 22:25 Bears–Lions — en directo en nuestras pantallas.{" "}
            <Link href="/es/noticias/nfl-semana-17-domingo-ano-nuevo-sol" className="text-cream underline">
              NFL semana 17: domingo de Año Nuevo en Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-partidos-domingo-19h-sol" className="text-cream underline">
              Franja de las 19:00: ocho partidos confirmados
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-sabado-noche-horarios-sol" className="text-cream underline">
              Horarios confirmados y noche del sáb 2 ene
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-domingo-americanos-en-madrid-sol" className="text-cream underline">
              NFL del domingo 3 de enero para estadounidenses en Madrid
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-domingo-para-aficionados-al-futbol-sol" className="text-cream underline">
              NFL semana 17 para aficionados al fútbol: domingo 3 de enero
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-ver-partidos-solo-fin-de-semana-sol" className="text-cream underline">
              ¿Ves solo la semana 17 de la NFL? Sábado y domingo junto a Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-rivalidades-division-fin-de-semana-sol" className="text-cream underline">
              NFL semana 17: las rivalidades de división de este fin de semana
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-domingo-defensa-equipos-especiales-guia-sol" className="text-cream underline">
              NFL semana 17 el domingo: fíjate en la defensa y los equipos especiales
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-domingo-grupos-distintos-equipos-sol" className="text-cream underline">
              NFL dom 3 ene: guía para amigos de distintos equipos
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-sabado-guia-principiantes-sol" className="text-cream underline">
              ¿Nuevo en la NFL? Guía para principiantes del sábado 2 ene junto a Sol
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-eagles-49ers-domingo-noche-sol" className="text-cream underline">
              Domingo 3 ene noche: Eagles–49ers 22:25 y Broncos–Patriots 02:20
            </Link>
            {" · "}
            <Link href="/es/noticias/nfl-semana-17-lions-bears-noche-sol" className="text-cream underline">
              Franja nocturna: Raiders–Cardinals 22:05 y Lions–Bears 22:25
            </Link>
          </p>
        ) : null}
      </Section>
      {/* Cuatro bares cerca de Sol — hub LIVE (DG 6 nov). */}
      <div id="cuatro-bares">
        <Section title="Cuatro bares cerca de Sol">
          <p>
            Cuatro locales hermanos a pocos minutos de la Puerta del Sol —
            Dubliners, O&apos;Connell St, O&apos;Reilly&apos;s y Four Corner.
            Distintas salas alrededor de la misma plaza. Empieza por la guía
            común:{" "}
            <a
              href="https://dublinersmadrid.es/es/cuatro-bares-fin-de-semana/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              cuatro bares, un fin de semana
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
                    CÓMO LLEGAR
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
            ¿Quieres el resumen de las cuatro salas alrededor de Sol? Mira{" "}
            <a
              href="https://dublinersmadrid.es/es/cuatro-bares-fin-de-semana/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold underline"
            >
              MEET US NEAR SOL
            </a>{" "}
            — direcciones, mapas y cómo quedan los locales alrededor de Sol.
          </p>
        </Section>
      </div>
      <HowToGetHere locale="es" />
      <SportsPageWayfinding locale="es" currentPath="/es/nfl-madrid" />
      <Section title="Dónde estamos">
        <p>
          {ADDRESS.full}. {HOURS.summaryEs}.
        </p>
        <p>
          <a
            href={BAR_MAPS.oconnells}
            target="_blank"
            rel="noopener noreferrer"
            data-event="directions"
            className="text-cream underline"
          >
            CÓMO LLEGAR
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
          <Link href="/es/location" className="text-cream underline">
            Ubicación
          </Link>
          {" · "}
          <Link href="/es/whats-on" className="text-cream underline">
            Agenda
          </Link>
        </p>
      </Section>
      <Section title="Preguntas frecuentes">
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
