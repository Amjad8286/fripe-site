import type { Metadata } from "next";
import { site } from "./site";

type SeoArgs = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
};

/** Build per-page metadata. Fixes the legacy site's empty "Home -" title problem. */
export function buildMetadata({ title, description, path = "/", image }: SeoArgs = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${site.name} — ${site.tagline}`
    : `${site.name} — Industrial Cotton Wipers Manufacturer & Bulk Supplier`;
  const desc = description ?? site.description;
  const url = `${site.url}${path}`;
  const ogImage = image ?? "/images/hero.webp";

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(site.url),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: site.name,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}
