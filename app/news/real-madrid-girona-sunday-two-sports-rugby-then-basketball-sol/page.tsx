import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_GIRONA_SUNDAY_TWO_SPORTS_RUGBY_THEN_BASKETBALL_SOL } from "@/lib/articles/real-madrid-girona-sunday-two-sports-rugby-then-basketball-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_GIRONA_SUNDAY_TWO_SPORTS_RUGBY_THEN_BASKETBALL_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_GIRONA_SUNDAY_TWO_SPORTS_RUGBY_THEN_BASKETBALL_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_GIRONA_SUNDAY_TWO_SPORTS_RUGBY_THEN_BASKETBALL_SOL} locale="en" />;
}
