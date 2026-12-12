import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PARIS_RM_FIRST_TIMERS } from "@/lib/articles/paris-real-madrid-tonight-first-timers-sol";
import { buildMetadata } from "@/lib/seo";

const c = PARIS_RM_FIRST_TIMERS.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PARIS_RM_FIRST_TIMERS.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PARIS_RM_FIRST_TIMERS} locale="es" />;
}
