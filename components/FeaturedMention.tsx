const SOURCE_URL =
  "https://www.irelandbeforeyoudie.com/top-10-best-irish-pubs-in-madrid-ranked/";

export function FeaturedMention({ locale }: { locale: "en" | "es" }) {
  const source = (
    <a
      href={SOURCE_URL}
      target="_blank"
      rel="noopener"
      className="text-cream/80 underline"
    >
      Ireland Before You Die
    </a>
  );

  return (
    <p
      data-mention="ireland-before-you-die"
      className="mt-6 border-t border-cream/15 pt-4 text-sm text-cream/70"
    >
      {locale === "es" ? (
        <>
          <span className="font-semibold">Mencionado en:</span>{" "}
          {"O'Connell St aparece en la lista de pubs irlandeses de Madrid de "}
          {source}{" (2026)."}
        </>
      ) : (
        <>
          <span className="font-semibold">As featured in:</span>{" "}
          {"O'Connell St is featured in "}
          {source}
          {"'s list of Irish pubs in Madrid (2026)."}
        </>
      )}
    </p>
  );
}
