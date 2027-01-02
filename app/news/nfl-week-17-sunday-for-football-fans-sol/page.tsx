import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK_17_SUNDAY_FOR_FOOTBALL_FANS_SOL } from "@/lib/articles/nfl-week-17-sunday-for-football-fans-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK_17_SUNDAY_FOR_FOOTBALL_FANS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK_17_SUNDAY_FOR_FOOTBALL_FANS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK_17_SUNDAY_FOR_FOOTBALL_FANS_SOL} locale="en" />;
}
