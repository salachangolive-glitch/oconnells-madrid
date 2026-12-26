import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_LAGUNA_TENERIFE_MEETING_POINT } from "@/lib/articles/real-madrid-laguna-tenerife-basketball-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_LAGUNA_TENERIFE_MEETING_POINT.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_LAGUNA_TENERIFE_MEETING_POINT.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_LAGUNA_TENERIFE_MEETING_POINT} locale="en" />;
}
