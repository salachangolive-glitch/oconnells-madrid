import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_ANADOLU_EFES_FANS_MEETING_POINT } from "@/lib/articles/real-madrid-anadolu-efes-fans-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_ANADOLU_EFES_FANS_MEETING_POINT.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_ANADOLU_EFES_FANS_MEETING_POINT.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={RM_ANADOLU_EFES_FANS_MEETING_POINT} locale="es" />;
}
