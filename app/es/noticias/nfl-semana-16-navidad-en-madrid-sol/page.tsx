import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK16_CHRISTMAS_MADRID } from "@/lib/articles/nfl-week-16-christmas-in-madrid-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK16_CHRISTMAS_MADRID.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK16_CHRISTMAS_MADRID.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK16_CHRISTMAS_MADRID} locale="es" />;
}
