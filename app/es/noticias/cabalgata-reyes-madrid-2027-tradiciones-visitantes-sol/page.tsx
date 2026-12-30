import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { THREE_KINGS_MADRID_2027_TRADITIONS_ADULT_VISITORS_SOL } from "@/lib/articles/three-kings-madrid-2027-traditions-adult-visitors-sol";
import { buildMetadata } from "@/lib/seo";

const c = THREE_KINGS_MADRID_2027_TRADITIONS_ADULT_VISITORS_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: THREE_KINGS_MADRID_2027_TRADITIONS_ADULT_VISITORS_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={THREE_KINGS_MADRID_2027_TRADITIONS_ADULT_VISITORS_SOL} locale="es" />;
}
