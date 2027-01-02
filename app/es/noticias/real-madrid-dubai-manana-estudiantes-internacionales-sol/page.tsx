import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_TOMORROW_INTERNATIONAL_STUDENTS_SOL } from "@/lib/articles/real-madrid-dubai-tomorrow-international-students-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_TOMORROW_INTERNATIONAL_STUDENTS_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_TOMORROW_INTERNATIONAL_STUDENTS_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_TOMORROW_INTERNATIONAL_STUDENTS_SOL} locale="es" />;
}
