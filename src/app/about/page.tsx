import Image from "next/image";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { Stats } from "@/components/sections/StatsWhy";
import { CtaBand } from "@/components/sections/CtaBand";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About Fripe",
  description:
    "Fripe (M/s. Dynamic Enterprises) is an industrial cotton-wiper manufacturer and bulk supplier with 20+ years of experience and warehouses across India for PAN-India and international supply.",
  path: "/about",
});

const values = [
  { title: "Quality", body: "Sorted, graded and inspected wipers — quality you can trust, batch after batch." },
  { title: "Reliability", body: "Stock across four warehouses so bulk and repeat orders are always met on time." },
  { title: "Customer focus", body: "Responsive support and the right grade recommended for your application." },
  { title: "Reuse", body: "Reclaimed cotton textiles put back to work — value recovered, waste reduced." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }]} />
      <Section className="border-b border-line">
        <Container>
          <Eyebrow>About Fripe</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tightish text-ink sm:text-5xl sm:leading-[1.05]">
            Your trusted industrial wiper partner — for over 20 years.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate">
            Fripe, operated by {site.legalName}, manufactures and supplies industrial cotton wipers in bulk
            across India and overseas. From colour &amp; white t-shirt cloths to hosiery, terry towel, fleece,
            flannel and cotton grades, we sort, cut and inspect every batch so industry gets clean, absorbent,
            lint-controlled wipers it can depend on.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">
            With a head office in {site.address.city}, {site.address.country} and stocking warehouses in{" "}
            {site.warehouses.join(", ")}, we are set up for fast PAN-India delivery and export-ready
            international supply.
          </p>
        </Container>
      </Section>

      <div className="relative aspect-[21/9] w-full overflow-hidden border-b border-line">
        {/* TODO: replace with a real photo of the Fripe sorting/wiper facility */}
        <Image src="/images/process/sorting.webp" alt="Fripe sorting and grading facility" fill className="object-cover" sizes="100vw" />
      </div>

      <Stats />

      <Section className="border-b border-line">
        <Container>
          <Eyebrow>Our team</Eyebrow>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {site.team.map((m) => (
              <div key={m.name} className="bg-paper p-7">
                <h3 className="font-display text-lg font-bold text-ink">{m.name}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-wide text-leaf">{m.role}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-b border-line">
        <Container>
          <Eyebrow>Our values</Eyebrow>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title} className="bg-paper p-7">
                <p className="font-mono text-xs text-leaf">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
