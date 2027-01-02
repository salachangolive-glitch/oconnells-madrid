import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_STAYING_THE_NIGHT } from "@/lib/articles/real-madrid-valencia-staying-the-night-in-madrid-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_STAYING_THE_NIGHT.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_STAYING_THE_NIGHT.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_STAYING_THE_NIGHT} locale="en" />;
}
