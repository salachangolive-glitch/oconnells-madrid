import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_SPANISH_DERBY } from "@/lib/articles/real-madrid-valencia-spanish-derby-euroleague-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_SPANISH_DERBY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_SPANISH_DERBY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_SPANISH_DERBY} locale="es" />;
}
