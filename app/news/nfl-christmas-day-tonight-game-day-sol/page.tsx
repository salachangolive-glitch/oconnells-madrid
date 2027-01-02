import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_CHRISTMAS_DAY_TONIGHT_GAME_DAY_SOL } from "@/lib/articles/nfl-christmas-day-tonight-game-day-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_CHRISTMAS_DAY_TONIGHT_GAME_DAY_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_CHRISTMAS_DAY_TONIGHT_GAME_DAY_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_CHRISTMAS_DAY_TONIGHT_GAME_DAY_SOL} locale="en" />;
}
