import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_OLYMPIACOS_SOL_TO_ARENA_METRO } from "@/lib/articles/real-madrid-olympiacos-sol-to-arena-metro";
import { buildMetadata } from "@/lib/seo";

const c = RM_OLYMPIACOS_SOL_TO_ARENA_METRO.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_OLYMPIACOS_SOL_TO_ARENA_METRO.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_OLYMPIACOS_SOL_TO_ARENA_METRO} locale="es" />;
}
