import { BayernBasketMovistarArticle } from "@/components/BayernBasketMovistarArticle";
import { BAYERN_MATCH_DAY_TIMING } from "@/lib/articles/real-madrid-bayern-match-day-timing";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = BAYERN_MATCH_DAY_TIMING;
const c = copy.en;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: paths.en,
});

export default function RealMadridBayernMatchDayTimingPage() {
  return <BayernBasketMovistarArticle locale="en" data={BAYERN_MATCH_DAY_TIMING} />;
}
