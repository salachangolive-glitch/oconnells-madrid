import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_SOLO_FANS_SOL } from "@/lib/articles/real-madrid-dubai-solo-fans-tuesday-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_SOLO_FANS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_SOLO_FANS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_SOLO_FANS_SOL} locale="en" />;
}
