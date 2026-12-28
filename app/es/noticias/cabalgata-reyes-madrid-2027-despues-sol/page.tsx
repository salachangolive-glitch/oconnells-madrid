import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { THREE_KINGS_PARADE_MADRID_2027_AFTER_PARADE_SOL } from "@/lib/articles/three-kings-parade-madrid-2027-after-parade-sol";
import { buildMetadata } from "@/lib/seo";

const c = THREE_KINGS_PARADE_MADRID_2027_AFTER_PARADE_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: THREE_KINGS_PARADE_MADRID_2027_AFTER_PARADE_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={THREE_KINGS_PARADE_MADRID_2027_AFTER_PARADE_SOL} locale="es" />;
}
