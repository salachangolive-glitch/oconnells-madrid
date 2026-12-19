import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PARIS_RM_AFTER_GAME } from "@/lib/articles/paris-real-madrid-after-the-game-thursday-sol";
import { buildMetadata } from "@/lib/seo";

const c = PARIS_RM_AFTER_GAME.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PARIS_RM_AFTER_GAME.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PARIS_RM_AFTER_GAME} locale="es" />;
}
