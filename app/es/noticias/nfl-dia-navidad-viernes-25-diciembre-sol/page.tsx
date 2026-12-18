import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_CHRISTMAS_DAY_FRIDAY_25 } from "@/lib/articles/nfl-christmas-day-friday-25-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_CHRISTMAS_DAY_FRIDAY_25.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_CHRISTMAS_DAY_FRIDAY_25.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_CHRISTMAS_DAY_FRIDAY_25} locale="es" />;
}
