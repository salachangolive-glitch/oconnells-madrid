import { ga4Enabled } from "@/lib/analytics";
import { barOrPubJsonLd, homeVenueJsonLd } from "@/lib/jsonld";
import { JsonLd } from "./JsonLd";
import { CookieBanner } from "./CookieBanner";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { StickyCta } from "./StickyCta";
import { PubMusicToggle } from "./PubMusicToggle";

type Locale = "en" | "es" | "de";

export function PageShell({
  children,
  locale = "en",
  altLangHref,
  cover,
  homeVenueSchema = false,
}: {
  children: React.ReactNode;
  locale?: Locale;
  altLangHref?: string;
  /** Homes EN/ES: venue schema with areaServed. */
  homeVenueSchema?: boolean;
  /** Optional full-bleed block under header (Home: photo + CTA band). */
  cover?: React.ReactNode;
}) {
  return (
    <>
      {/* Site-wide BarOrPub schema, description + hasMenu per page locale */}
      <JsonLd data={homeVenueSchema ? homeVenueJsonLd(locale) : barOrPubJsonLd(locale)} />
      <SiteHeader locale={locale} altLangHref={altLangHref} />
      {cover}
      <main
        className={
          cover
            ? "mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-8 sm:pt-10"
            : "mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-8 sm:pt-12"
        }
      >
        {children}
      </main>
      <SiteFooter locale={locale} />
      <StickyCta locale={locale} />
      <PubMusicToggle locale={locale} />
      {ga4Enabled() ? <CookieBanner locale={locale === "de" ? "en" : locale} /> : null}
    </>
  );
}
