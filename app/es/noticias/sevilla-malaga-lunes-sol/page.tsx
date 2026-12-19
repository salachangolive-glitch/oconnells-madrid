import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SEVILLA_MALAGA } from "@/lib/articles/sevilla-malaga-monday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = SEVILLA_MALAGA.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: SEVILLA_MALAGA.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={SEVILLA_MALAGA} locale="es" />;
}