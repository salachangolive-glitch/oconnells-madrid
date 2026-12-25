import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_VISITING_FANS_SOL_GUIDE } from "@/lib/articles/real-madrid-dubai-visiting-fans-sol-guide";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_VISITING_FANS_SOL_GUIDE.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_VISITING_FANS_SOL_GUIDE.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_VISITING_FANS_SOL_GUIDE} locale="es" />;
}
