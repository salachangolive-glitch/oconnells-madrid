import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { BORDEAUX_MUNSTER_CHAMPIONS_CUP_SUNDAY_RUGBY_SCORING_GUIDE_SOL } from "@/lib/articles/bordeaux-munster-champions-cup-sunday-rugby-scoring-guide-sol";
import { buildMetadata } from "@/lib/seo";

const c = BORDEAUX_MUNSTER_CHAMPIONS_CUP_SUNDAY_RUGBY_SCORING_GUIDE_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: BORDEAUX_MUNSTER_CHAMPIONS_CUP_SUNDAY_RUGBY_SCORING_GUIDE_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={BORDEAUX_MUNSTER_CHAMPIONS_CUP_SUNDAY_RUGBY_SCORING_GUIDE_SOL} locale="en" />;
}
