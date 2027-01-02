import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK17_NEW_YEAR_SUNDAY } from "@/lib/articles/nfl-week-17-new-year-sunday-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK17_NEW_YEAR_SUNDAY.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK17_NEW_YEAR_SUNDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK17_NEW_YEAR_SUNDAY} locale="en" />;
}
