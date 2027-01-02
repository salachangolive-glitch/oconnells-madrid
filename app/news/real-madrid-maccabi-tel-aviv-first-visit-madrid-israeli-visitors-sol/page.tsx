import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_MACCABI_TEL_AVIV_FIRST_VISIT_MADRID_ISRAELI_VISITORS_SOL } from "@/lib/articles/real-madrid-maccabi-tel-aviv-first-visit-madrid-israeli-visitors-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_MACCABI_TEL_AVIV_FIRST_VISIT_MADRID_ISRAELI_VISITORS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_MACCABI_TEL_AVIV_FIRST_VISIT_MADRID_ISRAELI_VISITORS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_MACCABI_TEL_AVIV_FIRST_VISIT_MADRID_ISRAELI_VISITORS_SOL} locale="en" />;
}
