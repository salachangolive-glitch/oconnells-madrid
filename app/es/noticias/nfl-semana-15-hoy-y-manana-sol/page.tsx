import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK15_TONIGHT_WEEKEND } from "@/lib/articles/nfl-week-15-tonight-weekend-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK15_TONIGHT_WEEKEND.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK15_TONIGHT_WEEKEND.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK15_TONIGHT_WEEKEND} locale="es" />;
}
