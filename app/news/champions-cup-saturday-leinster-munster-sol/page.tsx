import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHAMPIONS_CUP_SATURDAY_LEINSTER_MUNSTER } from "@/lib/articles/champions-cup-saturday-leinster-munster-sol";
import { buildMetadata } from "@/lib/seo";

const c = CHAMPIONS_CUP_SATURDAY_LEINSTER_MUNSTER.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: CHAMPIONS_CUP_SATURDAY_LEINSTER_MUNSTER.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CHAMPIONS_CUP_SATURDAY_LEINSTER_MUNSTER} locale="en" />;
}
