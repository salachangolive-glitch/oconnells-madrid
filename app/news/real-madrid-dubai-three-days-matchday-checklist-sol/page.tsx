import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_THREE_DAYS_CHECKLIST } from "@/lib/articles/real-madrid-dubai-three-days-matchday-checklist-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_THREE_DAYS_CHECKLIST.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_THREE_DAYS_CHECKLIST.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_THREE_DAYS_CHECKLIST} locale="en" />;
}
