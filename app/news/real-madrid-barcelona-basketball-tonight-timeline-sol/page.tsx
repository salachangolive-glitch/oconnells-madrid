import { RmBarcaBasketArticle } from "@/components/RmBarcaBasketArticle";
import { RM_BARCA_TONIGHT_DEC3 } from "@/lib/articles/rm-barca-basket-tonight-dec3";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = RM_BARCA_TONIGHT_DEC3;

export const metadata = buildMetadata({
  title: copy.en.title,
  description: copy.en.description,
  path: paths.en,
  locale: "en",
});

export default function Page() {
  return <RmBarcaBasketArticle locale="en" data={RM_BARCA_TONIGHT_DEC3} />;
}
