import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK_17_SATURDAY_NIGHT_FULL_SCHEDULE_SOL } from "@/lib/articles/nfl-week-17-saturday-night-full-schedule-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK_17_SATURDAY_NIGHT_FULL_SCHEDULE_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK_17_SATURDAY_NIGHT_FULL_SCHEDULE_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK_17_SATURDAY_NIGHT_FULL_SCHEDULE_SOL} locale="en" />;
}
