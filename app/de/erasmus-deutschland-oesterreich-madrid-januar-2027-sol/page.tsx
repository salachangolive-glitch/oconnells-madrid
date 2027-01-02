import { ErasmusOrigin2027Guide } from "@/components/ErasmusOrigin2027Guide";
import { ORIGIN_GUIDES } from "@/lib/articles/erasmus-origin-2027-guides";
import { buildMetadata } from "@/lib/seo";

const g = ORIGIN_GUIDES["de"];

export const metadata = buildMetadata({
  title: g.title,
  description: g.description,
  path: g.path,
  locale: "de",
});

export default function Page() {
  return <ErasmusOrigin2027Guide id="de" />;
}
