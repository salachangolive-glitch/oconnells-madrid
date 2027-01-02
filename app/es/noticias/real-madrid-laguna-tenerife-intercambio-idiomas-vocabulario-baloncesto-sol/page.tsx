import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_LAGUNA_TENERIFE_ENGLISH_SPANISH_BASKETBALL_LANGUAGE_EXCHANGE_SOL } from "@/lib/articles/real-madrid-laguna-tenerife-english-spanish-basketball-language-exchange-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_LAGUNA_TENERIFE_ENGLISH_SPANISH_BASKETBALL_LANGUAGE_EXCHANGE_SOL.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_LAGUNA_TENERIFE_ENGLISH_SPANISH_BASKETBALL_LANGUAGE_EXCHANGE_SOL.paths.es,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_LAGUNA_TENERIFE_ENGLISH_SPANISH_BASKETBALL_LANGUAGE_EXCHANGE_SOL} locale="es" />;
}
