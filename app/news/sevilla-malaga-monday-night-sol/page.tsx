import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SEVILLA_MALAGA } from "@/lib/articles/sevilla-malaga-monday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: SEVILLA_MALAGA.copy.en.title,
  description: SEVILLA_MALAGA.copy.en.description,
  path: SEVILLA_MALAGA.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={SEVILLA_MALAGA} locale="en" />;
}