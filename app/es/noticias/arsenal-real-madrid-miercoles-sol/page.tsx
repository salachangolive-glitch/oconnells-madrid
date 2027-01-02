import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ARSENAL_REAL_MADRID } from "@/lib/articles/arsenal-real-madrid-wednesday-night-sol";
import { buildMetadata } from "@/lib/seo";

const c = ARSENAL_REAL_MADRID.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ARSENAL_REAL_MADRID.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={ARSENAL_REAL_MADRID} locale="es" />;
}