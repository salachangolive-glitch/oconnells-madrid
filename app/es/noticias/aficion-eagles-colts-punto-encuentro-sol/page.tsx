import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { EAGLES_COLTS_FANS_SUNDAY } from "@/lib/articles/eagles-colts-fans-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = EAGLES_COLTS_FANS_SUNDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: EAGLES_COLTS_FANS_SUNDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={EAGLES_COLTS_FANS_SUNDAY} locale="es" />;
}
