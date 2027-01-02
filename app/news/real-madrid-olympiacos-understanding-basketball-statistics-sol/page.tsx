import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_UNDERSTANDING_BASKETBALL_STATISTICS_SOL } from "@/lib/articles/real-madrid-olympiacos-understanding-basketball-statistics-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_UNDERSTANDING_BASKETBALL_STATISTICS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_UNDERSTANDING_BASKETBALL_STATISTICS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_UNDERSTANDING_BASKETBALL_STATISTICS_SOL} locale="en" />;
}
