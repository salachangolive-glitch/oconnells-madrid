import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_LAGUNA_TENERIFE_NEW_YEAR_SATURDAY_ARRIVAL_PLAN_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-new-year-saturday-arrival-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_LAGUNA_TENERIFE_NEW_YEAR_SATURDAY_ARRIVAL_PLAN_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_LAGUNA_TENERIFE_NEW_YEAR_SATURDAY_ARRIVAL_PLAN_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_LAGUNA_TENERIFE_NEW_YEAR_SATURDAY_ARRIVAL_PLAN_SOL} locale="en" />;
}
