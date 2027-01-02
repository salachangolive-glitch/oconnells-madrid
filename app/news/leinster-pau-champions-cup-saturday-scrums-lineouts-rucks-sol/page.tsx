import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LEINSTER_PAU_CHAMPIONS_CUP_SATURDAY_SCRUMS_LINEOUTS_RUCKS_SOL } from "@/lib/articles/leinster-pau-champions-cup-saturday-scrums-lineouts-rucks-sol";
import { buildMetadata } from "@/lib/seo";

const c = LEINSTER_PAU_CHAMPIONS_CUP_SATURDAY_SCRUMS_LINEOUTS_RUCKS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LEINSTER_PAU_CHAMPIONS_CUP_SATURDAY_SCRUMS_LINEOUTS_RUCKS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={LEINSTER_PAU_CHAMPIONS_CUP_SATURDAY_SCRUMS_LINEOUTS_RUCKS_SOL} locale="en" />;
}
