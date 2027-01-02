import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { COPA_OCTAVOS_ENERO_2027 } from "@/lib/articles/copa-del-rey-octavos-january-2027-sol";
import { buildMetadata } from "@/lib/seo";

const c = COPA_OCTAVOS_ENERO_2027.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: COPA_OCTAVOS_ENERO_2027.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={COPA_OCTAVOS_ENERO_2027} locale="es" />;
}