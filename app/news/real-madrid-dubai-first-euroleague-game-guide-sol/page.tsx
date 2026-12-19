import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_FIRST_EUROLEAGUE_GUIDE } from "@/lib/articles/real-madrid-dubai-first-euroleague-game-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_FIRST_EUROLEAGUE_GUIDE.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_FIRST_EUROLEAGUE_GUIDE.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_FIRST_EUROLEAGUE_GUIDE} locale="en" />;
}
