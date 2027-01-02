import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { REAL_MADRID_MACCABI_TEL_AVIV_ISRAELI_FANS_MEETING_POINT_SOL } from "@/lib/articles/real-madrid-maccabi-tel-aviv-israeli-fans-meeting-point-sol";
import { buildMetadata } from "@/lib/seo";

const c = REAL_MADRID_MACCABI_TEL_AVIV_ISRAELI_FANS_MEETING_POINT_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: REAL_MADRID_MACCABI_TEL_AVIV_ISRAELI_FANS_MEETING_POINT_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={REAL_MADRID_MACCABI_TEL_AVIV_ISRAELI_FANS_MEETING_POINT_SOL} locale="en" />;
}
