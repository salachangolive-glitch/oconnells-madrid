import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL } from "@/lib/articles/nfl-week-16-saturday-tonight-live-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL} locale="es" />;
}
