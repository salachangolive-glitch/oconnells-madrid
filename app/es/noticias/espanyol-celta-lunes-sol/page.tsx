import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ESPANYOL_CELTA_MONDAY } from "@/lib/articles/espanyol-celta-monday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ESPANYOL_CELTA_MONDAY.copy.es.title,
  description: ESPANYOL_CELTA_MONDAY.copy.es.description,
  path: ESPANYOL_CELTA_MONDAY.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={ESPANYOL_CELTA_MONDAY} locale="es" />;
}