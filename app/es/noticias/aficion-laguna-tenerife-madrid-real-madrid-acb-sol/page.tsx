import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LAGUNA_TENERIFE_FANS_MADRID_REAL_MADRID_ACB_SOL } from "@/lib/articles/laguna-tenerife-fans-madrid-real-madrid-acb-sol";
import { buildMetadata } from "@/lib/seo";

const c = LAGUNA_TENERIFE_FANS_MADRID_REAL_MADRID_ACB_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LAGUNA_TENERIFE_FANS_MADRID_REAL_MADRID_ACB_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={LAGUNA_TENERIFE_FANS_MADRID_REAL_MADRID_ACB_SOL} locale="es" />;
}
