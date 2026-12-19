import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { MANCHESTER_CITY_BRENTFORD } from "@/lib/articles/manchester-city-brentford-saturday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: MANCHESTER_CITY_BRENTFORD.copy.en.title,
  description: MANCHESTER_CITY_BRENTFORD.copy.en.description,
  path: MANCHESTER_CITY_BRENTFORD.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={MANCHESTER_CITY_BRENTFORD} locale="en" />;
}