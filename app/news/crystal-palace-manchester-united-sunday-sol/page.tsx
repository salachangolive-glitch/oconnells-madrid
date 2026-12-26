import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { CRYSTAL_PALACE_MANCHESTER_UNITED } from "@/lib/articles/crystal-palace-manchester-united-sunday-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: CRYSTAL_PALACE_MANCHESTER_UNITED.copy.en.title,
  description: CRYSTAL_PALACE_MANCHESTER_UNITED.copy.en.description,
  path: CRYSTAL_PALACE_MANCHESTER_UNITED.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={CRYSTAL_PALACE_MANCHESTER_UNITED} locale="en" />;
}