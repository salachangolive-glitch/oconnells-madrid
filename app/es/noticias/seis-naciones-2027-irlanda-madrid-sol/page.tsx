import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { SIX_NATIONS_2027_IRELAND_MADRID } from "@/lib/articles/six-nations-2027-ireland-madrid-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: SIX_NATIONS_2027_IRELAND_MADRID.copy.es.title,
  description: SIX_NATIONS_2027_IRELAND_MADRID.copy.es.description,
  path: SIX_NATIONS_2027_IRELAND_MADRID.paths.es,
  locale: "es",
});

export default function SeisNaciones2027IrlandaMadridPage() {
  return <MatchNewsArticle data={SIX_NATIONS_2027_IRELAND_MADRID} locale="es" />;
}