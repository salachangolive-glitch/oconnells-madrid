import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK15_SATURDAY_NIGHT } from "@/lib/articles/nfl-week-15-saturday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK15_SATURDAY_NIGHT.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK15_SATURDAY_NIGHT.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK15_SATURDAY_NIGHT} locale="es" />;
}
