import { ValenciaBasketFansArticle } from "@/components/ValenciaBasketFansArticle";
import { VALENCIA_BASKET_FANS_DEC17 } from "@/lib/articles/valencia-basket-fans-dec17";
import { buildMetadata } from "@/lib/seo";

const c = VALENCIA_BASKET_FANS_DEC17.copy;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: VALENCIA_BASKET_FANS_DEC17.path,
  locale: "es",
});

export default function Page() {
  return <ValenciaBasketFansArticle />;
}