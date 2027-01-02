import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ESPANYOL_ALAVES } from "@/lib/articles/espanyol-alaves-friday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ESPANYOL_ALAVES.copy.en.title,
  description: ESPANYOL_ALAVES.copy.en.description,
  path: ESPANYOL_ALAVES.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ESPANYOL_ALAVES} locale="en" />;
}