import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHAMPIONS_CUP_ROUND_3_FRENCH_CLUBS_PAU_TOULOUSE_BORDEAUX_SOL } from "@/lib/articles/champions-cup-round-3-french-clubs-pau-toulouse-bordeaux-sol";
import { buildMetadata } from "@/lib/seo";

const c = CHAMPIONS_CUP_ROUND_3_FRENCH_CLUBS_PAU_TOULOUSE_BORDEAUX_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: CHAMPIONS_CUP_ROUND_3_FRENCH_CLUBS_PAU_TOULOUSE_BORDEAUX_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CHAMPIONS_CUP_ROUND_3_FRENCH_CLUBS_PAU_TOULOUSE_BORDEAUX_SOL} locale="en" />;
}
