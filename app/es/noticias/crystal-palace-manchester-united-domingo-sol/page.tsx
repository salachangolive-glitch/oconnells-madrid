import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CRYSTAL_PALACE_MANCHESTER_UNITED } from "@/lib/articles/crystal-palace-manchester-united-sunday-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: CRYSTAL_PALACE_MANCHESTER_UNITED.copy.es.title,
  description: CRYSTAL_PALACE_MANCHESTER_UNITED.copy.es.description,
  path: CRYSTAL_PALACE_MANCHESTER_UNITED.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={CRYSTAL_PALACE_MANCHESTER_UNITED} locale="es" />;
}