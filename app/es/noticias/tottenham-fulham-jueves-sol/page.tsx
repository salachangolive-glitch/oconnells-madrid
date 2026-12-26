import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { TOTTENHAM_FULHAM } from "@/lib/articles/tottenham-fulham-thursday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = TOTTENHAM_FULHAM.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: TOTTENHAM_FULHAM.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={TOTTENHAM_FULHAM} locale="es" />;
}