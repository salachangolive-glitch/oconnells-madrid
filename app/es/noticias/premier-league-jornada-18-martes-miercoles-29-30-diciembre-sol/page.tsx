import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { PREMIER_MW18_TUE_WED_29_30 } from "@/lib/articles/premier-league-matchweek-18-tuesday-wednesday-29-30-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = PREMIER_MW18_TUE_WED_29_30.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: PREMIER_MW18_TUE_WED_29_30.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={PREMIER_MW18_TUE_WED_29_30} locale="es" />;
}