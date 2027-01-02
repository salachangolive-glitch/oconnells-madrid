import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SATURDAY_12_DEC_RUGBY_PREMIER } from "@/lib/articles/saturday-12-december-rugby-premier-sol";
import { buildMetadata } from "@/lib/seo";

const c = SATURDAY_12_DEC_RUGBY_PREMIER.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: SATURDAY_12_DEC_RUGBY_PREMIER.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={SATURDAY_12_DEC_RUGBY_PREMIER} locale="es" />;
}
