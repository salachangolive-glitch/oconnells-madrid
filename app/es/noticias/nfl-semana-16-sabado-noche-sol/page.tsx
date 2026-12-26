import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_SATURDAY_NIGHT } from "@/lib/articles/nfl-week-16-saturday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_SATURDAY_NIGHT.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_SATURDAY_NIGHT.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_SATURDAY_NIGHT} locale="es" />;
}
