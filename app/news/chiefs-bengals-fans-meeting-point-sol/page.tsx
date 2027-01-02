import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHIEFS_BENGALS_FANS_SUNDAY } from "@/lib/articles/chiefs-bengals-fans-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = CHIEFS_BENGALS_FANS_SUNDAY.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: CHIEFS_BENGALS_FANS_SUNDAY.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CHIEFS_BENGALS_FANS_SUNDAY} locale="en" />;
}
