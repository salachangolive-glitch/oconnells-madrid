import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHAMPIONS_CUP_ROUND3_IRISH_RUGBY_SOL } from "@/lib/articles/champions-cup-round-3-irish-rugby-weekend-sol";
import { buildMetadata } from "@/lib/seo";

const c = CHAMPIONS_CUP_ROUND3_IRISH_RUGBY_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: CHAMPIONS_CUP_ROUND3_IRISH_RUGBY_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CHAMPIONS_CUP_ROUND3_IRISH_RUGBY_SOL} locale="en" />;
}
