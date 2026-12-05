import { GetafeInterEscaldesArticle } from "@/components/GetafeInterEscaldesArticle";
import { GETAFE_INTER_ESCALDES } from "@/lib/articles/getafe-inter-escaldes-dec10";
import { buildMetadata } from "@/lib/seo";

const c = GETAFE_INTER_ESCALDES.copy.ca;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: GETAFE_INTER_ESCALDES.paths.ca,
  locale: "es",
});

export default function GetafeInterEscaldesCaPage() {
  return <GetafeInterEscaldesArticle locale="ca" />;
}