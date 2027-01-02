import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_CHRISTMAS_DAY_ARRIVAL_METRO_SOL } from "@/lib/articles/nfl-christmas-day-arrival-metro-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_CHRISTMAS_DAY_ARRIVAL_METRO_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_CHRISTMAS_DAY_ARRIVAL_METRO_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_CHRISTMAS_DAY_ARRIVAL_METRO_SOL} locale="es" />;
}
