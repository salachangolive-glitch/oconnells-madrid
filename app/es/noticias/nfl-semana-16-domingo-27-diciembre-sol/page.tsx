import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_SUNDAY_27_DEC } from "@/lib/articles/nfl-week-16-sunday-27-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_SUNDAY_27_DEC.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_SUNDAY_27_DEC.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_SUNDAY_27_DEC} locale="es" />;
}
