import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { NFL_WEEK_17_SUNDAY_DEFENCE_SPECIAL_TEAMS_WATCHING_GUIDE_SOL } from "@/lib/articles/nfl-week-17-sunday-defence-special-teams-watching-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = NFL_WEEK_17_SUNDAY_DEFENCE_SPECIAL_TEAMS_WATCHING_GUIDE_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: NFL_WEEK_17_SUNDAY_DEFENCE_SPECIAL_TEAMS_WATCHING_GUIDE_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={NFL_WEEK_17_SUNDAY_DEFENCE_SPECIAL_TEAMS_WATCHING_GUIDE_SOL} locale="es" />;
}
