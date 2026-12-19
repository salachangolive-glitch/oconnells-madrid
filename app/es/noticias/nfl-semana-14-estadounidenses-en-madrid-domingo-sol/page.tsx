import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK14_AMERICANS_IN_MADRID } from "@/lib/articles/nfl-week-14-americans-in-madrid-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK14_AMERICANS_IN_MADRID.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK14_AMERICANS_IN_MADRID.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK14_AMERICANS_IN_MADRID} locale="es" />;
}
