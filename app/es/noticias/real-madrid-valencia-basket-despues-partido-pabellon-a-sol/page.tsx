import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_AFTER_GAME } from "@/lib/articles/real-madrid-valencia-after-game-arena-to-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_AFTER_GAME.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_AFTER_GAME.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_AFTER_GAME} locale="es" />;
}
