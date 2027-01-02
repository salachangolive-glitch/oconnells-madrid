import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_GREEK_RESIDENTS_MADRID_SOL } from "@/lib/articles/real-madrid-olympiacos-greek-residents-madrid-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_GREEK_RESIDENTS_MADRID_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_GREEK_RESIDENTS_MADRID_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_GREEK_RESIDENTS_MADRID_SOL} locale="en" />;
}
