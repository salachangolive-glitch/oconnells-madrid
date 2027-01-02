import { LaskFansMadridArticle } from "@/components/LaskFansMadridArticle";
import { LASK_FANS_MADRID } from "@/lib/articles/lask-fans-madrid-treffpunkt";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = LASK_FANS_MADRID;
const c = copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: paths.en,
  locale: "en",
});

export default function LaskFansMadridMeetingPointSolPage() {
  return <LaskFansMadridArticle locale="en" />;
}
