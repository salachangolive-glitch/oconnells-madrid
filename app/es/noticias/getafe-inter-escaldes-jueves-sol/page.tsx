import { GetafeInterEscaldesArticle } from "@/components/GetafeInterEscaldesArticle";
import { GETAFE_INTER_ESCALDES } from "@/lib/articles/getafe-inter-escaldes-dec10";
import { buildMetadata } from "@/lib/seo";

const c = GETAFE_INTER_ESCALDES.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: GETAFE_INTER_ESCALDES.paths.es,
  locale: "es",
});

export default function GetafeInterEscaldesEsPage() {
  return <GetafeInterEscaldesArticle locale="es" />;
}