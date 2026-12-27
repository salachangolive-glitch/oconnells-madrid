import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { RM_OLYMPIACOS_SPLIT_GROUP_SOL } from "@/lib/articles/real-madrid-olympiacos-split-group-greek-fans-sol";
import { buildMetadata } from "@/lib/seo";

const c = RM_OLYMPIACOS_SPLIT_GROUP_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: RM_OLYMPIACOS_SPLIT_GROUP_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={RM_OLYMPIACOS_SPLIT_GROUP_SOL} locale="es" />;
}
