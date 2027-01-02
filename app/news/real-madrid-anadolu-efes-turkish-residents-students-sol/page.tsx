import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_ANADOLU_EFES_TURKISH_RESIDENTS_STUDENTS_SOL } from "@/lib/articles/real-madrid-anadolu-efes-turkish-residents-students-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_ANADOLU_EFES_TURKISH_RESIDENTS_STUDENTS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_ANADOLU_EFES_TURKISH_RESIDENTS_STUDENTS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_ANADOLU_EFES_TURKISH_RESIDENTS_STUDENTS_SOL} locale="en" />;
}
