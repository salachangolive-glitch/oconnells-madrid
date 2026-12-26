import { BayernBasketMovistarArticle } from "@/components/BayernBasketMovistarArticle";
import { BAYERN_MATCH_DAY_TIMING } from "@/lib/articles/real-madrid-bayern-match-day-timing";
import { buildMetadata } from "@/lib/seo";

const { paths, copy } = BAYERN_MATCH_DAY_TIMING;
const c = copy.de;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: paths.de,
  locale: "de",
});

export default function DeRealMadridBayernSpieltagZeitplanPage() {
  return <BayernBasketMovistarArticle locale="de" data={BAYERN_MATCH_DAY_TIMING} />;
}
