import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_TONIGHT_EVENING_FOR_TWO_SOL } from "@/lib/articles/real-madrid-dubai-tonight-evening-for-two-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_TONIGHT_EVENING_FOR_TWO_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_TONIGHT_EVENING_FOR_TWO_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_TONIGHT_EVENING_FOR_TWO_SOL} locale="es" />;
}
