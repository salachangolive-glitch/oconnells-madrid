import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_SOL_HOTELS_EVENING_PLAN } from "@/lib/articles/real-madrid-dubai-sol-hotels-evening-plan";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_SOL_HOTELS_EVENING_PLAN.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_SOL_HOTELS_EVENING_PLAN.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_SOL_HOTELS_EVENING_PLAN} locale="es" />;
}
