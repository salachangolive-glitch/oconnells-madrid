import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { TOTTENHAM_ARSENAL } from "@/lib/articles/tottenham-arsenal-sunday-afternoon-sol";
import { buildMetadata } from "@/lib/seo";

const c = TOTTENHAM_ARSENAL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: TOTTENHAM_ARSENAL.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={TOTTENHAM_ARSENAL} locale="es" />;
}