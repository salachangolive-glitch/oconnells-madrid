import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_VALENCIA_COPA_THURSDAY } from "@/lib/articles/real-madrid-valencia-copa-thursday-17-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_VALENCIA_COPA_THURSDAY.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_VALENCIA_COPA_THURSDAY.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={RM_VALENCIA_COPA_THURSDAY} locale="es" />;
}
