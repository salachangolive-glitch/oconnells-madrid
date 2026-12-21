import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ST_PATRICKS_DAY_2027_WEDNESDAY } from "@/lib/articles/st-patricks-day-2027-wednesday-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ST_PATRICKS_DAY_2027_WEDNESDAY.copy.en.title,
  description: ST_PATRICKS_DAY_2027_WEDNESDAY.copy.en.description,
  path: ST_PATRICKS_DAY_2027_WEDNESDAY.paths.en,
  locale: "en",
});

export default function StPatricksDay2027WednesdayPage() {
  return <MatchNewsArticle data={ST_PATRICKS_DAY_2027_WEDNESDAY} locale="en" />;
}