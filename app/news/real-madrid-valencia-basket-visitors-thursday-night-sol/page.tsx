import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_VISITORS_THURSDAY } from "@/lib/articles/real-madrid-valencia-visitors-thursday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_VISITORS_THURSDAY.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_VISITORS_THURSDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_VISITORS_THURSDAY} locale="en" />;
}
