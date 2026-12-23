import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_AFTER_GAME } from "@/lib/articles/real-madrid-olympiacos-after-the-game-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_AFTER_GAME.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_AFTER_GAME.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_AFTER_GAME} locale="en" />;
}
