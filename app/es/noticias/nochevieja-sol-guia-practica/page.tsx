import { NocheviejaSolGuide } from "@/components/NocheviejaSolGuide";
import { NOCHEVIEJA_SOL_2026 } from "@/lib/articles/nochevieja-sol-guia-2026";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = NOCHEVIEJA_SOL_2026;

export const metadata = buildMetadata({
  title: copy.es.title,
  description: copy.es.description,
  path: paths.es,
  locale: "es",
});

export default function Page() {
  return <NocheviejaSolGuide locale="es" />;
}
