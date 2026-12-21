import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ST_PATRICKS_DAY_2027_WEDNESDAY } from "@/lib/articles/st-patricks-day-2027-wednesday-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ST_PATRICKS_DAY_2027_WEDNESDAY.copy.es.title,
  description: ST_PATRICKS_DAY_2027_WEDNESDAY.copy.es.description,
  path: ST_PATRICKS_DAY_2027_WEDNESDAY.paths.es,
  locale: "es",
});

export default function SanPatricio2027MiercolesPage() {
  return <MatchNewsArticle data={ST_PATRICKS_DAY_2027_WEDNESDAY} locale="es" />;
}