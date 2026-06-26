import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Eyebrow, SpecTag, Button } from "@/components/ui/primitives";
import { CtaBand } from "@/components/sections/CtaBand";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { productLines } from "@/content/products";

export const metadata = buildMetadata({
  title: "Industrial Cotton Wipers — Product Range",
  description:
    "Explore Fripe's five wiper lines: colour & white t-shirt, hosiery & terry towel, sweat shirt & fleece, light & heavy cotton, and flannel & printed wipers — supplied in bulk across India and export.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
        ]}
      />
      <Section className="border-b border-line">
        <Container>
          <Eyebrow>Product range</Eyebrow>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-extrabold tracking-tightish text-ink sm:text-5xl sm:leading-[1.05]">
            Five grades of industrial cotton wiper.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate">
            Each grade is sorted, cut and inspected for absorbency and lint, then supplied in bulk to your
            specification — for delivery across India and export.
          </p>

          <div className="mt-14 flex flex-col gap-6">
            {productLines.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="group grid gap-6 overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:shadow-[0_24px_50px_-30px_rgba(20,23,26,0.4)] md:grid-cols-[0.9fr_1.1fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper md:aspect-auto">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 45vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 md:p-9">
                  <p className="font-mono text-xs text-leaf">{p.index}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-ink">{p.name}</h2>
                  <p className="mt-3 max-w-md text-slate">{p.short}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.specs.map((s) => (
                      <SpecTag key={s}>{s}</SpecTag>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fern">
                    View line details
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* TODO: replace public/catalog.pdf with the current Fripe industrial-wiper catalogue */}
          <div className="mt-12">
            <Button href="/catalog.pdf" variant="ghost">
              Download full catalog (PDF)
            </Button>
          </div>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
