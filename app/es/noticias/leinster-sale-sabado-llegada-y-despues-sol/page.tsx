import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LEINSTER_SALE_ARRIVAL_AND_AFTER } from "@/lib/articles/leinster-sale-saturday-arrival-and-after-sol";
import { buildMetadata } from "@/lib/seo";

const c = LEINSTER_SALE_ARRIVAL_AND_AFTER.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LEINSTER_SALE_ARRIVAL_AND_AFTER.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={LEINSTER_SALE_ARRIVAL_AND_AFTER} locale="es" />;
}
