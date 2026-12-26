import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ZARAGOZA_BARCELONA_TUESDAY } from "@/lib/articles/zaragoza-barcelona-tuesday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ZARAGOZA_BARCELONA_TUESDAY.copy.en.title,
  description: ZARAGOZA_BARCELONA_TUESDAY.copy.en.description,
  path: ZARAGOZA_BARCELONA_TUESDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ZARAGOZA_BARCELONA_TUESDAY} locale="en" />;
}