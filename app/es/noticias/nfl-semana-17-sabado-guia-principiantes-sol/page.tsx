import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK17_SATURDAY_BEGINNERS_SOL } from "@/lib/articles/nfl-week-17-saturday-beginners-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK17_SATURDAY_BEGINNERS_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK17_SATURDAY_BEGINNERS_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK17_SATURDAY_BEGINNERS_SOL} locale="es" />;
}
