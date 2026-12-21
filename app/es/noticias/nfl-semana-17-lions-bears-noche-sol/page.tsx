import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK17_LIONS_BEARS_LATE } from "@/lib/articles/nfl-week-17-lions-bears-late-games-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK17_LIONS_BEARS_LATE.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK17_LIONS_BEARS_LATE.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK17_LIONS_BEARS_LATE} locale="es" />;
}
