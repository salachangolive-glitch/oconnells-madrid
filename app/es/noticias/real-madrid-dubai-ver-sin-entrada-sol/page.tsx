import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_DUBAI_WATCH_WITHOUT_TICKET } from "@/lib/articles/real-madrid-dubai-watch-without-ticket-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_DUBAI_WATCH_WITHOUT_TICKET.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_DUBAI_WATCH_WITHOUT_TICKET.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_DUBAI_WATCH_WITHOUT_TICKET} locale="es" />;
}
