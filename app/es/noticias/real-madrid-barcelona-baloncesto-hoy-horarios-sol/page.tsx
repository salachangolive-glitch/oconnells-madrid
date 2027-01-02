import { RmBarcaBasketArticle } from "@/components/RmBarcaBasketArticle";
import { RM_BARCA_TONIGHT_DEC3 } from "@/lib/articles/rm-barca-basket-tonight-dec3";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = RM_BARCA_TONIGHT_DEC3;

export const metadata = buildMetadata({
  title: copy.es.title,
  description: copy.es.description,
  path: paths.es,
  locale: "es",
});

export default function Page() {
  return <RmBarcaBasketArticle locale="es" data={RM_BARCA_TONIGHT_DEC3} />;
}
