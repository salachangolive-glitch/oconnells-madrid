import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_CHRISTMAS_WEEK } from "@/lib/articles/real-madrid-dubai-christmas-week-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_CHRISTMAS_WEEK.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_CHRISTMAS_WEEK.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_CHRISTMAS_WEEK} locale="es" />;
}
