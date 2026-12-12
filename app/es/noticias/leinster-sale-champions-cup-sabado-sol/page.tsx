import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LEINSTER_SALE_SATURDAY } from "@/lib/articles/leinster-sale-champions-cup-saturday-sol";
import { buildMetadata } from "@/lib/seo";

const c = LEINSTER_SALE_SATURDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LEINSTER_SALE_SATURDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={LEINSTER_SALE_SATURDAY} locale="es" />;
}
