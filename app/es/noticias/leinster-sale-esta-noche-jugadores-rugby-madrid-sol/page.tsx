import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { LEINSTER_SALE_RUGBY_PLAYERS_TONIGHT } from "@/lib/articles/leinster-sale-tonight-madrid-rugby-players-sol";
import { buildMetadata } from "@/lib/seo";

const c = LEINSTER_SALE_RUGBY_PLAYERS_TONIGHT.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: LEINSTER_SALE_RUGBY_PLAYERS_TONIGHT.paths.es,
  locale: "es",
});

export default function Page() {
  return <MatchNewsArticle data={LEINSTER_SALE_RUGBY_PLAYERS_TONIGHT} locale="es" />;
}
