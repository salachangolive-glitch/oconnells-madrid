import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK17_EARLY_SUNDAY_19H } from "@/lib/articles/nfl-week-17-early-sunday-games-19h-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK17_EARLY_SUNDAY_19H.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK17_EARLY_SUNDAY_19H.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK17_EARLY_SUNDAY_19H} locale="en" />;
}
