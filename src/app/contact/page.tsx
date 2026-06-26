import { MapPin, Phone, Mail, Clock, Warehouse } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact & Request a Quote",
  description:
    "Request a quote or samples for industrial cotton wipers from Fripe (M/s. Dynamic Enterprises). Call, email or WhatsApp us for bulk supply across India and export.",
  path: "/contact",
});

type Search = { product?: string; type?: string };

export default function ContactPage({ searchParams }: { searchParams: Search }) {
  const defaultType =
    searchParams.type === "sample" ? "sample" : searchParams.type === "partner" ? "partner" : "quote";

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }]} />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow>Let&apos;s talk supply</Eyebrow>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tightish text-ink sm:text-5xl sm:leading-[1.05]">
              Request a quote.
            </h1>
            <p className="mt-5 max-w-sm text-lg text-slate">
              Tell us the wiper grade, quantity and delivery location. We&apos;ll get back to you with pricing
              and availability — or message us on WhatsApp for the fastest response.
            </p>

            <ul className="mt-10 space-y-5">
              <li className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-fern" />
                <span className="text-sm text-ink">
                  Head Office
                  <br />
                  {/* TODO: add full street address & pincode for the Mumbai head office */}
                  {site.address.city}, {site.address.region}, {site.address.country}
                </span>
              </li>
              <li className="flex gap-4">
                <Warehouse className="mt-0.5 h-5 w-5 shrink-0 text-fern" />
                <span className="text-sm text-ink">
                  Warehouses
                  <br />
                  {site.warehouses.join(" · ")}
                </span>
              </li>
              <li className="flex gap-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-fern" />
                <span className="text-sm text-ink">
                  <a href={`tel:${site.phoneHref}`} className="hover:text-fern">
                    {site.phone}
                  </a>
                  <br />
                  <a href={`tel:${site.phoneAltHref}`} className="hover:text-fern">
                    {site.phoneAlt}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-fern" />
                <span className="text-sm text-ink">
                  <a href={`mailto:${site.email}`} className="hover:text-fern">
                    {site.email}
                  </a>
                  <br />
                  <a href={`mailto:${site.emailAlt}`} className="hover:text-fern">
                    {site.emailAlt}
                  </a>
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="h-5 w-5 shrink-0 text-fern" />
                <span className="text-sm text-ink">{site.hours}</span>
              </li>
            </ul>
          </div>

          <QuoteForm defaultProduct={searchParams.product ?? ""} defaultType={defaultType} />
        </Container>
      </Section>
    </>
  );
}
