import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { THREE_KINGS_EVE_MADRID_2027_ALTERNATIVE_EVENING_SOL } from "@/lib/articles/three-kings-eve-madrid-2027-alternative-evening-sol";
import { buildMetadata } from "@/lib/seo";

const c = THREE_KINGS_EVE_MADRID_2027_ALTERNATIVE_EVENING_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: THREE_KINGS_EVE_MADRID_2027_ALTERNATIVE_EVENING_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={THREE_KINGS_EVE_MADRID_2027_ALTERNATIVE_EVENING_SOL} locale="en" />;
}
