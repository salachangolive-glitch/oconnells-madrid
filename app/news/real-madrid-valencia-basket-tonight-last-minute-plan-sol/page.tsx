import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_TONIGHT_LAST_MINUTE } from "@/lib/articles/real-madrid-valencia-tonight-last-minute-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_TONIGHT_LAST_MINUTE.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_TONIGHT_LAST_MINUTE.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_TONIGHT_LAST_MINUTE} locale="en" />;
}
