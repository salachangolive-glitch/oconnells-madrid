import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_ARENA_TO_SOL_METRO } from "@/lib/articles/real-madrid-dubai-arena-to-sol-metro";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_ARENA_TO_SOL_METRO.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_ARENA_TO_SOL_METRO.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_ARENA_TO_SOL_METRO} locale="en" />;
}
