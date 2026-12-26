import { ErasmusWelcome2027Article } from "@/components/ErasmusWelcome2027Article";
import { ERASMUS_WELCOME_JAN_2027 } from "@/lib/articles/erasmus-january-2027-welcome-sol";
import { buildMetadata } from "@/lib/seo";

const c = ERASMUS_WELCOME_JAN_2027.copy.es;

export const metadata = buildMetadata({
  title: c.title,
  description: c.description,
  path: ERASMUS_WELCOME_JAN_2027.paths.es,
  locale: "es",
});

export default function Page() {
  return <ErasmusWelcome2027Article locale="es" />;
}
