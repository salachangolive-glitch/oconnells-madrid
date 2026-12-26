import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { AC_MILAN_NAPOLI_SERIE_A } from "@/lib/articles/ac-milan-napoli-serie-a-sunday-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: AC_MILAN_NAPOLI_SERIE_A.copy.en.title,
  description: AC_MILAN_NAPOLI_SERIE_A.copy.en.description,
  path: AC_MILAN_NAPOLI_SERIE_A.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={AC_MILAN_NAPOLI_SERIE_A} locale="en" />;
}