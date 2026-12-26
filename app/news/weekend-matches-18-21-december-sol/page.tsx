import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ORGANIC_WEEKEND_MATCHES_18_21 } from "@/lib/articles/organic-weekend-matches-18-21-december-sol";
import { buildMetadata } from "@/lib/seo";

const c = ORGANIC_WEEKEND_MATCHES_18_21.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ORGANIC_WEEKEND_MATCHES_18_21.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ORGANIC_WEEKEND_MATCHES_18_21} locale="en" />;
}
