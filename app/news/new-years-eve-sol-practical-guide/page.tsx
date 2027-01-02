import { NocheviejaSolGuide } from "@/components/NocheviejaSolGuide";
import { NOCHEVIEJA_SOL_2026 } from "@/lib/articles/nochevieja-sol-guia-2026";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = NOCHEVIEJA_SOL_2026;

export const metadata = buildMetadata({
  title: copy.en.title,
  description: copy.en.description,
  path: paths.en,
  locale: "en",
});

export default function Page() {
  return <NocheviejaSolGuide locale="en" />;
}
