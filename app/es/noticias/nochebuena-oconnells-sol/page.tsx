import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CHRISTMAS_EVE_OCONNELLS } from "@/lib/articles/christmas-eve-oconnells-sol";
import { buildMetadata } from "@/lib/seo";

const c = CHRISTMAS_EVE_OCONNELLS.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: CHRISTMAS_EVE_OCONNELLS.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={CHRISTMAS_EVE_OCONNELLS} locale="es" />;
}