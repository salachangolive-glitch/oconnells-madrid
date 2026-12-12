import { LaskFansMadridArticle } from "@/components/LaskFansMadridArticle";
import { LASK_FANS_MADRID } from "@/lib/articles/lask-fans-madrid-treffpunkt";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = LASK_FANS_MADRID;
const c = copy.de;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: paths.de,
  locale: "de",
});

export default function DeRealMadridLaskTreffpunktPage() {
  return <LaskFansMadridArticle locale="de" />;
}
