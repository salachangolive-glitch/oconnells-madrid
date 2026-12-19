import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHRISTMAS_EVE_OCONNELLS } from "@/lib/articles/christmas-eve-oconnells-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: CHRISTMAS_EVE_OCONNELLS.copy.en.title,
  description: CHRISTMAS_EVE_OCONNELLS.copy.en.description,
  path: CHRISTMAS_EVE_OCONNELLS.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CHRISTMAS_EVE_OCONNELLS} locale="en" />;
}