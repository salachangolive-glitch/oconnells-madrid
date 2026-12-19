import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_BY_TRAIN } from "@/lib/articles/real-madrid-valencia-by-train-from-valencia-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_BY_TRAIN.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_BY_TRAIN.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_BY_TRAIN} locale="en" />;
}
