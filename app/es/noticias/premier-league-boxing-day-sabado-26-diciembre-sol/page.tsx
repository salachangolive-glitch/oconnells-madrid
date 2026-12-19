import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PREMIER_BOXING_DAY_SATURDAY_26 } from "@/lib/articles/premier-league-boxing-day-saturday-26-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = PREMIER_BOXING_DAY_SATURDAY_26.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PREMIER_BOXING_DAY_SATURDAY_26.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={PREMIER_BOXING_DAY_SATURDAY_26} locale="es" />;
}
