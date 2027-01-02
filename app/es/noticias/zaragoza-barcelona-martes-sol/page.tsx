import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ZARAGOZA_BARCELONA_TUESDAY } from "@/lib/articles/zaragoza-barcelona-tuesday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ZARAGOZA_BARCELONA_TUESDAY.copy.es.title,
  description: ZARAGOZA_BARCELONA_TUESDAY.copy.es.description,
  path: ZARAGOZA_BARCELONA_TUESDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={ZARAGOZA_BARCELONA_TUESDAY} locale="es" />;
}