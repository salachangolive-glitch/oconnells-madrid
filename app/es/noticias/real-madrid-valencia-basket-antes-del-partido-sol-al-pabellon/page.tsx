import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_BEFORE_GAME } from "@/lib/articles/real-madrid-valencia-before-game-sol-to-arena";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_BEFORE_GAME.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_BEFORE_GAME.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_BEFORE_GAME} locale="es" />;
}
