import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_TIME_ZONES } from "@/lib/articles/real-madrid-dubai-tip-off-time-zones-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_TIME_ZONES.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_TIME_ZONES.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_TIME_ZONES} locale="es" />;
}
