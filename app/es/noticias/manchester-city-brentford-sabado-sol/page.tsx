import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { MANCHESTER_CITY_BRENTFORD } from "@/lib/articles/manchester-city-brentford-saturday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = MANCHESTER_CITY_BRENTFORD.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: MANCHESTER_CITY_BRENTFORD.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={MANCHESTER_CITY_BRENTFORD} locale="es" />;
}