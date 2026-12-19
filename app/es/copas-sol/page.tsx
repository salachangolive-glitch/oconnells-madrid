import { DrinksSolLanding } from "@/components/DrinksSolLanding";
import { PageShell } from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Copas junto a Sol · Pub irlandés en el centro",
  description:
    "Copas en el centro de Madrid junto a la Puerta del Sol: O'Connell St, pub irlandés en Calle de Espoz y Mina 7. Copas después de la cena de empresa, hasta las 03:00–03:30.",
  path: "/es/copas-sol",
  locale: "es",
});

export default function EsCopasSolPage() {
  return (
    <PageShell locale="es" altLangHref="/drinks-sol">
      <DrinksSolLanding locale="es" />
    </PageShell>
  );
}
