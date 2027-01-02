import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_LAGUNA_TENERIFE_DISCOVER_LIGA_ENDESA_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-discover-liga-endesa-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_LAGUNA_TENERIFE_DISCOVER_LIGA_ENDESA_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_LAGUNA_TENERIFE_DISCOVER_LIGA_ENDESA_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_LAGUNA_TENERIFE_DISCOVER_LIGA_ENDESA_SOL} locale="es" />;
}
