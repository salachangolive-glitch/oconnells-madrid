import { RmBarcaBasketArticle } from "@/components/RmBarcaBasketArticle";
import { RM_BARCA_FANS_DEC3 } from "@/lib/articles/barca-fans-basket-dec3";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = RM_BARCA_FANS_DEC3;

export const metadata = buildMetadata({
  title: copy.en.title,
  description: copy.en.description,
  path: paths.en,
  locale: "en",
});

export default function Page() {
  return <RmBarcaBasketArticle locale="en" data={RM_BARCA_FANS_DEC3} />;
}
