import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { GLASGOW_LEICESTER_CHAMPIONS_CUP_SCOTTISH_ENGLISH_RUGBY_FANS_SOL } from "@/lib/articles/glasgow-leicester-champions-cup-scottish-english-rugby-fans-sol";
import { buildMetadata } from "@/lib/seo";

const c = GLASGOW_LEICESTER_CHAMPIONS_CUP_SCOTTISH_ENGLISH_RUGBY_FANS_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: GLASGOW_LEICESTER_CHAMPIONS_CUP_SCOTTISH_ENGLISH_RUGBY_FANS_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={GLASGOW_LEICESTER_CHAMPIONS_CUP_SCOTTISH_ENGLISH_RUGBY_FANS_SOL} locale="en" />;
}
