import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_POST_CHRISTMAS_WEEKEND } from "@/lib/articles/nfl-week-16-post-christmas-weekend-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_POST_CHRISTMAS_WEEKEND.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_POST_CHRISTMAS_WEEKEND.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_POST_CHRISTMAS_WEEKEND} locale="en" />;
}
