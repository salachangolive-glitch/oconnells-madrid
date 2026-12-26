import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ELCHE_SEVILLA } from "@/lib/articles/elche-sevilla-friday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = ELCHE_SEVILLA.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ELCHE_SEVILLA.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={ELCHE_SEVILLA} locale="es" />;
}