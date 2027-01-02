import { AficionOsasunaDiciembreArticle } from "@/components/AficionOsasunaDiciembreArticle";
import { AFICION_OSASUNA_DICIEMBRE } from "@/lib/articles/aficion-osasuna-diciembre-sol";
import { buildMetadata } from "@/lib/seo";

const c = AFICION_OSASUNA_DICIEMBRE.copy;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: AFICION_OSASUNA_DICIEMBRE.path,
  locale: "es",
});

export default function Page() {
  return <AficionOsasunaDiciembreArticle />;
}