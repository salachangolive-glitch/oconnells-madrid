import { Domingo20LaligaPuntoEncuentroArticle } from "@/components/Domingo20LaligaPuntoEncuentroArticle";
import { DOMINGO_20_LALIGA_SOL } from "@/lib/articles/domingo-20-laliga-punto-encuentro-sol";
import { buildMetadata } from "@/lib/seo";

const c = DOMINGO_20_LALIGA_SOL.copy;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: DOMINGO_20_LALIGA_SOL.path,
  locale: "es",
});

export default function Page() {
  return <Domingo20LaligaPuntoEncuentroArticle />;
}