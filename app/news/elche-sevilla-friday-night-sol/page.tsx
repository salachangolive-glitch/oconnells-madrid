import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ELCHE_SEVILLA } from "@/lib/articles/elche-sevilla-friday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ELCHE_SEVILLA.copy.en.title,
  description: ELCHE_SEVILLA.copy.en.description,
  path: ELCHE_SEVILLA.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ELCHE_SEVILLA} locale="en" />;
}