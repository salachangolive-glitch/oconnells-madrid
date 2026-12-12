import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PARIS_RM_THURSDAY_PLAN } from "@/lib/articles/paris-real-madrid-thursday-evening-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = PARIS_RM_THURSDAY_PLAN.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PARIS_RM_THURSDAY_PLAN.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PARIS_RM_THURSDAY_PLAN} locale="es" />;
}
