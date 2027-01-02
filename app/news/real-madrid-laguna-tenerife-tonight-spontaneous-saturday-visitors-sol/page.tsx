import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_LAGUNA_TENERIFE_TONIGHT_SPONTANEOUS_SATURDAY_VISITORS_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-tonight-spontaneous-saturday-visitors-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_LAGUNA_TENERIFE_TONIGHT_SPONTANEOUS_SATURDAY_VISITORS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_LAGUNA_TENERIFE_TONIGHT_SPONTANEOUS_SATURDAY_VISITORS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_LAGUNA_TENERIFE_TONIGHT_SPONTANEOUS_SATURDAY_VISITORS_SOL} locale="en" />;
}
