import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_OLYMPIACOS_AFTER_WORK_COLLEAGUES_THURSDAY_SOL } from "@/lib/articles/real-madrid-olympiacos-after-work-colleagues-thursday-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_OLYMPIACOS_AFTER_WORK_COLLEAGUES_THURSDAY_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_OLYMPIACOS_AFTER_WORK_COLLEAGUES_THURSDAY_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_OLYMPIACOS_AFTER_WORK_COLLEAGUES_THURSDAY_SOL} locale="es" />;
}
