import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK15_LATE_GAMES } from "@/lib/articles/nfl-week-15-late-games-sunday-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK15_LATE_GAMES.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK15_LATE_GAMES.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK15_LATE_GAMES} locale="en" />;
}
