import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { BARCELONA_MANCHESTER_CITY } from "@/lib/articles/barcelona-manchester-city-tuesday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = BARCELONA_MANCHESTER_CITY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: BARCELONA_MANCHESTER_CITY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={BARCELONA_MANCHESTER_CITY} locale="es" />;
}