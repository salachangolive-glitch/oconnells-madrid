import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PARIS_RM_BASKET_THURSDAY } from "@/lib/articles/paris-real-madrid-basketball-thursday-sol";
import { buildMetadata } from "@/lib/seo";

const c = PARIS_RM_BASKET_THURSDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PARIS_RM_BASKET_THURSDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PARIS_RM_BASKET_THURSDAY} locale="es" />;
}
