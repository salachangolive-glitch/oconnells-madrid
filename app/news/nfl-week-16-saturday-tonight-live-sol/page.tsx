import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL } from "@/lib/articles/nfl-week-16-saturday-tonight-live-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_SATURDAY_TONIGHT_LIVE_SOL} locale="en" />;
}
