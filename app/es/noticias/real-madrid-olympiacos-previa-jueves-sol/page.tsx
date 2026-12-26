import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_OLYMPIACOS_PRE_GAME_THURSDAY } from "@/lib/articles/real-madrid-olympiacos-pre-game-sol-thursday";
import { buildMetadata } from "@/lib/seo";

const c = RM_OLYMPIACOS_PRE_GAME_THURSDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_OLYMPIACOS_PRE_GAME_THURSDAY.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={RM_OLYMPIACOS_PRE_GAME_THURSDAY} locale="es" />;
}
