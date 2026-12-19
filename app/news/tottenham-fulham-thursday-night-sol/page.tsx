import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { TOTTENHAM_FULHAM } from "@/lib/articles/tottenham-fulham-thursday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: TOTTENHAM_FULHAM.copy.en.title,
  description: TOTTENHAM_FULHAM.copy.en.description,
  path: TOTTENHAM_FULHAM.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={TOTTENHAM_FULHAM} locale="en" />;
}