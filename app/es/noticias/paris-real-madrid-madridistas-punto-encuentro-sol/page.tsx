import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PARIS_RM_MADRIDISTAS } from "@/lib/articles/paris-real-madrid-madridistas-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = PARIS_RM_MADRIDISTAS.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PARIS_RM_MADRIDISTAS.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PARIS_RM_MADRIDISTAS} locale="es" />;
}
