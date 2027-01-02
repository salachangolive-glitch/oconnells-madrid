import { DrinksSolLanding } from "@/components/DrinksSolLanding";
import { PageShell } from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Drinks near Sol · Irish pub in central Madrid",
  description:
    "Drinks near Puerta del Sol: O'Connell St, an Irish pub at Calle de Espoz y Mina 7, Madrid. Drinks after the office Christmas dinner, open until 03:00–03:30.",
  path: "/drinks-sol",
});

export default function DrinksSolPage() {
  return (
    <PageShell locale="en" altLangHref="/es/copas-sol">
      <DrinksSolLanding locale="en" />
    </PageShell>
  );
}
