import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_US_TIME_ZONES } from "@/lib/articles/nfl-week-16-us-fans-madrid-time-zones-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_US_TIME_ZONES.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_US_TIME_ZONES.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_US_TIME_ZONES} locale="es" />;
}
