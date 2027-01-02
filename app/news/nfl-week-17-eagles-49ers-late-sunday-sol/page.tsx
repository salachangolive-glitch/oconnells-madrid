import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK17_EAGLES_49ERS_LATE_SUNDAY_SOL } from "@/lib/articles/nfl-week-17-eagles-49ers-late-sunday-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK17_EAGLES_49ERS_LATE_SUNDAY_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK17_EAGLES_49ERS_LATE_SUNDAY_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK17_EAGLES_49ERS_LATE_SUNDAY_SOL} locale="en" />;
}
