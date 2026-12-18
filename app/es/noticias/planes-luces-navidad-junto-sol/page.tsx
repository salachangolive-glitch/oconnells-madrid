import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ORGANIC_CHRISTMAS_LIGHTS_PLANS } from "@/lib/articles/organic-christmas-lights-plans-sol";
import { buildMetadata } from "@/lib/seo";

const c = ORGANIC_CHRISTMAS_LIGHTS_PLANS.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ORGANIC_CHRISTMAS_LIGHTS_PLANS.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={ORGANIC_CHRISTMAS_LIGHTS_PLANS} locale="es" />;
}
