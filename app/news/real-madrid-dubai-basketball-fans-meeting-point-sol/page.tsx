import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_BASKET_MEETING_POINT } from "@/lib/articles/real-madrid-dubai-basketball-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_BASKET_MEETING_POINT.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_BASKET_MEETING_POINT.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_BASKET_MEETING_POINT} locale="en" />;
}
