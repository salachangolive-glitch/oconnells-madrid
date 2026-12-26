import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_CHRISTMAS_DAY_MEETING_POINT_SOL } from "@/lib/articles/nfl-christmas-day-packers-bears-bills-broncos-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_CHRISTMAS_DAY_MEETING_POINT_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_CHRISTMAS_DAY_MEETING_POINT_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_CHRISTMAS_DAY_MEETING_POINT_SOL} locale="en" />;
}
