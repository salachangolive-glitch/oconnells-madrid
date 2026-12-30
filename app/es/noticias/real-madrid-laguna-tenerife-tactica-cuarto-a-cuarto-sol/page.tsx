import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_LAGUNA_TENERIFE_WATCH_TACTICS_QUARTER_BY_QUARTER_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-watch-tactics-quarter-by-quarter-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_LAGUNA_TENERIFE_WATCH_TACTICS_QUARTER_BY_QUARTER_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_LAGUNA_TENERIFE_WATCH_TACTICS_QUARTER_BY_QUARTER_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_LAGUNA_TENERIFE_WATCH_TACTICS_QUARTER_BY_QUARTER_SOL} locale="es" />;
}
