import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_LAGUNA_TENERIFE_AFTER_GAME_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-after-game-arena-to-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_LAGUNA_TENERIFE_AFTER_GAME_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_LAGUNA_TENERIFE_AFTER_GAME_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_LAGUNA_TENERIFE_AFTER_GAME_SOL} locale="en" />;
}
