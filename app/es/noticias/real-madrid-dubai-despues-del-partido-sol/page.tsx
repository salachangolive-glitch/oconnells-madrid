import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_AFTER_THE_GAME } from "@/lib/articles/real-madrid-dubai-after-the-game-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_AFTER_THE_GAME.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_AFTER_THE_GAME.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_AFTER_THE_GAME} locale="es" />;
}
