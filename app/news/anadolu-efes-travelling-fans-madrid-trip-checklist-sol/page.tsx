import { MatchNewsArticle } from "@/components/MatchNewsArticle";
import { ANADOLU_EFES_TRAVELLING_FANS_MADRID_TRIP_CHECKLIST_SOL } from "@/lib/articles/anadolu-efes-travelling-fans-madrid-trip-checklist-sol";
import { buildMetadata } from "@/lib/seo";

const c = ANADOLU_EFES_TRAVELLING_FANS_MADRID_TRIP_CHECKLIST_SOL.copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ANADOLU_EFES_TRAVELLING_FANS_MADRID_TRIP_CHECKLIST_SOL.paths.en,
});

export default function Page() {
  return <MatchNewsArticle data={ANADOLU_EFES_TRAVELLING_FANS_MADRID_TRIP_CHECKLIST_SOL} locale="en" />;
}
