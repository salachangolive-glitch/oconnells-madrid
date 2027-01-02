import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SALE_SHARKS_FANS_SATURDAY } from "@/lib/articles/sale-sharks-fans-madrid-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = SALE_SHARKS_FANS_SATURDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: SALE_SHARKS_FANS_SATURDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={SALE_SHARKS_FANS_SATURDAY} locale="es" />;
}
