import { ErasmusOrigin2027Guide } from "@/components/ErasmusOrigin2027Guide";
import { ORIGIN_GUIDES } from "@/lib/articles/erasmus-origin-2027-guides";
import { buildMetadata } from "@/lib/seo";

const g = ORIGIN_GUIDES["us-sports"];

export const metadata = buildMetadata({
  title: g.title,
  description: g.description,
  path: g.path,
  locale: "en",
});

export default function Page() {
  return <ErasmusOrigin2027Guide id="us-sports" />;
}
