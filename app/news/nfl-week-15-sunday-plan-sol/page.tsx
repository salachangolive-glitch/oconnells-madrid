import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK15_SUNDAY_PLAN } from "@/lib/articles/nfl-week-15-sunday-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK15_SUNDAY_PLAN.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK15_SUNDAY_PLAN.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK15_SUNDAY_PLAN} locale="en" />;
}
