import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK_17_DIVISION_RIVALRIES_WEEKEND_SOL } from "@/lib/articles/nfl-week-17-division-rivalries-weekend-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK_17_DIVISION_RIVALRIES_WEEKEND_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK_17_DIVISION_RIVALRIES_WEEKEND_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK_17_DIVISION_RIVALRIES_WEEKEND_SOL} locale="es" />;
}
