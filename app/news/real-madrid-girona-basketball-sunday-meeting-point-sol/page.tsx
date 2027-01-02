import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_GIRONA_BASKETBALL_SUNDAY_MEETING_POINT_SOL } from "@/lib/articles/real-madrid-girona-basketball-sunday-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_GIRONA_BASKETBALL_SUNDAY_MEETING_POINT_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_GIRONA_BASKETBALL_SUNDAY_MEETING_POINT_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_GIRONA_BASKETBALL_SUNDAY_MEETING_POINT_SOL} locale="en" />;
}
