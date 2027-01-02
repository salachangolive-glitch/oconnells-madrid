import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_OLYMPIACOS_FANS_MEETING_POINT } from "@/lib/articles/real-madrid-olympiacos-fans-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_OLYMPIACOS_FANS_MEETING_POINT.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_OLYMPIACOS_FANS_MEETING_POINT.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_OLYMPIACOS_FANS_MEETING_POINT} locale="es" />;
}
