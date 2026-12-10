import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK14_LATE_GAMES } from "@/lib/articles/nfl-week-14-late-games-sunday-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK14_LATE_GAMES.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK14_LATE_GAMES.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK14_LATE_GAMES} locale="es" />;
}
