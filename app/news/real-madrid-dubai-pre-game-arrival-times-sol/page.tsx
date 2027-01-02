import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_DUBAI_PRE_GAME_ARRIVAL } from "@/lib/articles/real-madrid-dubai-pre-game-arrival-times-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_DUBAI_PRE_GAME_ARRIVAL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_DUBAI_PRE_GAME_ARRIVAL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={RM_DUBAI_PRE_GAME_ARRIVAL} locale="en" />;
}
