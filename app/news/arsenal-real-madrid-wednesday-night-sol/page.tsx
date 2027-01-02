import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ARSENAL_REAL_MADRID } from "@/lib/articles/arsenal-real-madrid-wednesday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: ARSENAL_REAL_MADRID.copy.en.title,
  description: ARSENAL_REAL_MADRID.copy.en.description,
  path: ARSENAL_REAL_MADRID.paths.en,
  locale: "en",
});

export default function Page() {
  return <MatchNewsArticle data={ARSENAL_REAL_MADRID} locale="en" />;
}