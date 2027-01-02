import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK14_SUNDAY } from "@/lib/articles/nfl-week-14-sunday-plan-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK14_SUNDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK14_SUNDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK14_SUNDAY} locale="es" />;
}
