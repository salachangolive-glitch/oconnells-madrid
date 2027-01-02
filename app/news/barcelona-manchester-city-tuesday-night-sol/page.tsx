import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { BARCELONA_MANCHESTER_CITY } from "@/lib/articles/barcelona-manchester-city-tuesday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: BARCELONA_MANCHESTER_CITY.copy.en.title,
  description: BARCELONA_MANCHESTER_CITY.copy.en.description,
  path: BARCELONA_MANCHESTER_CITY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={BARCELONA_MANCHESTER_CITY} locale="en" />;
}