import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_PLAN_AHEAD_TUESDAY } from "@/lib/articles/real-madrid-dubai-plan-ahead-tuesday-29-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_PLAN_AHEAD_TUESDAY.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_PLAN_AHEAD_TUESDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_PLAN_AHEAD_TUESDAY} locale="en" />;
}
