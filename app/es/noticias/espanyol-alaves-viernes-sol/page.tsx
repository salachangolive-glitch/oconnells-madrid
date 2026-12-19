import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ESPANYOL_ALAVES } from "@/lib/articles/espanyol-alaves-friday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = ESPANYOL_ALAVES.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ESPANYOL_ALAVES.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={ESPANYOL_ALAVES} locale="es" />;
}