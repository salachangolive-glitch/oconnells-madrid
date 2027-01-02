import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_LATE_WINDOW_49ERS_CHIEFS } from "@/lib/articles/nfl-week-16-49ers-chiefs-late-window-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_LATE_WINDOW_49ERS_CHIEFS.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_LATE_WINDOW_49ERS_CHIEFS.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_LATE_WINDOW_49ERS_CHIEFS} locale="en" />;
}
