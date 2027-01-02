import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SIX_NATIONS_2027_IRELAND_MADRID } from "@/lib/articles/six-nations-2027-ireland-madrid-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: SIX_NATIONS_2027_IRELAND_MADRID.copy.en.title,
  description: SIX_NATIONS_2027_IRELAND_MADRID.copy.en.description,
  path: SIX_NATIONS_2027_IRELAND_MADRID.paths.en,
  locale: "en",
});

export default function SixNations2027IrelandMadridPage() {
  return <MatchNewsArticle data={SIX_NATIONS_2027_IRELAND_MADRID} locale="en" />;
}