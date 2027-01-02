import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_FRIENDS_PREDICTIONS_NIGHT_SOL } from "@/lib/articles/real-madrid-dubai-friends-predictions-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_FRIENDS_PREDICTIONS_NIGHT_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_FRIENDS_PREDICTIONS_NIGHT_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_FRIENDS_PREDICTIONS_NIGHT_SOL} locale="es" />;
}
