import { Domingo13LaligaPuntoEncuentroArticle } from "@/components/Domingo13LaligaPuntoEncuentroArticle";
import { DOMINGO_13_LALIGA_SOL } from "@/lib/articles/domingo-13-laliga-punto-encuentro-sol";
import { buildMetadata } from "@/lib/seo";

const c = DOMINGO_13_LALIGA_SOL.copy;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: DOMINGO_13_LALIGA_SOL.path,
  locale: "es",
});

export default function Page() {
  return <Domingo13LaligaPuntoEncuentroArticle />;
}