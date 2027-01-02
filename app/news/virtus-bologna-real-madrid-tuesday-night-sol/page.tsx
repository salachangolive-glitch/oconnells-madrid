import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { VIRTUS_RM_BASKET_TUESDAY } from "@/lib/articles/virtus-bologna-real-madrid-tuesday-night-sol";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: VIRTUS_RM_BASKET_TUESDAY.copy.en.title,
  description: VIRTUS_RM_BASKET_TUESDAY.copy.en.description,
  path: VIRTUS_RM_BASKET_TUESDAY.paths.en,
  locale: "en",
});

export default function VirtusBolognaRealMadridTuesdayPage() {
  return <MatchNewsArticle data={VIRTUS_RM_BASKET_TUESDAY} locale="en" />;
}