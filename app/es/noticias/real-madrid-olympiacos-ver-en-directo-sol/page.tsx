import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_WATCH_LIVE_SOL_WITHOUT_TICKET } from "@/lib/articles/real-madrid-olympiacos-watch-live-sol-without-ticket";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_WATCH_LIVE_SOL_WITHOUT_TICKET.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_WATCH_LIVE_SOL_WITHOUT_TICKET.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_WATCH_LIVE_SOL_WITHOUT_TICKET} locale="es" />;
}
