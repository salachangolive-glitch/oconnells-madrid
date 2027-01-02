import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_DISCOVER_EUROLEAGUE_FIRST_TIME_SOL } from "@/lib/articles/real-madrid-olympiacos-discover-euroleague-first-time-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_DISCOVER_EUROLEAGUE_FIRST_TIME_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_DISCOVER_EUROLEAGUE_FIRST_TIME_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_DISCOVER_EUROLEAGUE_FIRST_TIME_SOL} locale="es" />;
}
