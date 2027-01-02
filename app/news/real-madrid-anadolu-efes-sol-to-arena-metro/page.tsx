import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_ANADOLU_EFES_SOL_TO_ARENA_METRO } from "@/lib/articles/real-madrid-anadolu-efes-sol-to-arena-metro";
import { buildMetadata } from "@/lib/seo";

const c = RM_ANADOLU_EFES_SOL_TO_ARENA_METRO.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_ANADOLU_EFES_SOL_TO_ARENA_METRO.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_ANADOLU_EFES_SOL_TO_ARENA_METRO} locale="en" />;
}
