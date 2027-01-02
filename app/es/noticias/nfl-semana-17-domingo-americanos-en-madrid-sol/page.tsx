import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK_17_SUNDAY_AMERICAN_EXPATS_MADRID_SOL } from "@/lib/articles/nfl-week-17-sunday-american-expats-madrid-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK_17_SUNDAY_AMERICAN_EXPATS_MADRID_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK_17_SUNDAY_AMERICAN_EXPATS_MADRID_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK_17_SUNDAY_AMERICAN_EXPATS_MADRID_SOL} locale="es" />;
}
