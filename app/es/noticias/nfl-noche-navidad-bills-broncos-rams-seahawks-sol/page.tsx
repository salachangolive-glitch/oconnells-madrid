import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_CHRISTMAS_NIGHT_BILLS_BRONCOS_RAMS_SEAHAWKS_SOL } from "@/lib/articles/nfl-christmas-night-bills-broncos-rams-seahawks-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_CHRISTMAS_NIGHT_BILLS_BRONCOS_RAMS_SEAHAWKS_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_CHRISTMAS_NIGHT_BILLS_BRONCOS_RAMS_SEAHAWKS_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_CHRISTMAS_NIGHT_BILLS_BRONCOS_RAMS_SEAHAWKS_SOL} locale="es" />;
}
