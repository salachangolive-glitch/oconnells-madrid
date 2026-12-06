import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { TOTTENHAM_ARSENAL } from "@/lib/articles/tottenham-arsenal-sunday-afternoon-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: TOTTENHAM_ARSENAL.copy.en.title,
  description: TOTTENHAM_ARSENAL.copy.en.description,
  path: TOTTENHAM_ARSENAL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={TOTTENHAM_ARSENAL} locale="en" />;
}