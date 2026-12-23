import { AtleticoFenerbahceArticle } from "@/components/AtleticoFenerbahceArticle";
import { ATLETICO_FENERBAHCE_2027 } from "@/lib/articles/atletico-fenerbahce-27-jan-2027-sol";
import { buildMetadata } from "@/lib/seo";

const c = ATLETICO_FENERBAHCE_2027.copy.tr;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ATLETICO_FENERBAHCE_2027.paths.tr,
  locale: "tr",
});

export default function Page() {
  return <AtleticoFenerbahceArticle locale="tr" />;
}
