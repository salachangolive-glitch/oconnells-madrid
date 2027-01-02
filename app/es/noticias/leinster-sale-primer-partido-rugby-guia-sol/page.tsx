import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LEINSTER_SALE_FIRST_RUGBY_GUIDE } from "@/lib/articles/leinster-sale-first-rugby-match-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = LEINSTER_SALE_FIRST_RUGBY_GUIDE.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LEINSTER_SALE_FIRST_RUGBY_GUIDE.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={LEINSTER_SALE_FIRST_RUGBY_GUIDE} locale="es" />;
}
