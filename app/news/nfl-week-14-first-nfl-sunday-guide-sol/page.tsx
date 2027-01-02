import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK14_FIRST_SUNDAY } from "@/lib/articles/nfl-week-14-first-sunday-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK14_FIRST_SUNDAY.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK14_FIRST_SUNDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK14_FIRST_SUNDAY} locale="en" />;
}
