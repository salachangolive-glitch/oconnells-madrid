import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ORGANIC_TARDEO_DRINKS_SOL } from "@/lib/articles/organic-tardeo-drinks-sol";
import { buildMetadata } from "@/lib/seo";

const c = ORGANIC_TARDEO_DRINKS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ORGANIC_TARDEO_DRINKS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ORGANIC_TARDEO_DRINKS_SOL} locale="en" />;
}
