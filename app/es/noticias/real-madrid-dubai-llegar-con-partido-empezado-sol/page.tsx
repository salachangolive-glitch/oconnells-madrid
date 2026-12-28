import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_JOIN_AFTER_TIP_OFF_CATCH_UP_SOL } from "@/lib/articles/real-madrid-dubai-join-after-tip-off-catch-up-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_JOIN_AFTER_TIP_OFF_CATCH_UP_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_JOIN_AFTER_TIP_OFF_CATCH_UP_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_JOIN_AFTER_TIP_OFF_CATCH_UP_SOL} locale="es" />;
}
