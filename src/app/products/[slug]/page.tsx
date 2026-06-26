import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, Check } from "lucide-react";
import { Container, Section, Eyebrow, SpecTag, Button } from "@/components/ui/primitives";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProductJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { productLines, getProductLine } from "@/content/products";

export function generateStaticParams() {
  return productLines.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = getProductLine(params.slug);
  if (!p) return buildMetadata({ title: "Product not found" });
  return buildMetadata({
    title: p.name,
    description: p.summary,
    path: `/products/${p.slug}`,
    image: p.image,
  });
}

export default function ProductLinePage({ params }: { params: { slug: string } }) {
  const p = getProductLine(params.slug);
  if (!p) notFound();

  const url = `${site.url}/products/${p.slug}`;

  return (
    <>
      <ProductJsonLd name={p.name} description={p.summary} image={p.image} url={url} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Products", url: "/products" },
          { name: p.name, url: `/products/${p.slug}` },
        ]}
      />

      <Section className="border-b border-line">
        <Container>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm text-slate transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" /> All products
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
            <div>
              <Eyebrow index={p.index}>Product line</Eyebrow>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tightish text-ink sm:text-5xl sm:leading-[1.04]">
                {p.name}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate">{p.summary}</p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.specs.map((s) => (
                  <SpecTag key={s}>{s}</SpecTag>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={`/contact?product=${p.slug}`} className="gap-1.5">
                  Request a quote <ArrowUpRight className="h-4 w-4" />
                </Button>
                <Button href={`/contact?product=${p.slug}&type=sample`} variant="ghost">
                  Request samples
                </Button>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-line bg-paper">
              <Image
                src={p.image}
                alt={p.name}
                width={900}
                height={700}
                className="h-full w-full object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Grades */}
      <Section className="border-b border-line">
        <Container>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Grades &amp; variants</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.grades.map((g) => (
              <div key={g.name} className="overflow-hidden rounded-2xl border border-line bg-white">
                {g.image && (
                  <div className="relative aspect-[4/3] bg-paper">
                    <Image src={g.image} alt={g.name} fill sizes="33vw" className="object-cover" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-ink">{g.name}</h3>
                  <p className="mt-1.5 text-sm text-slate">{g.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Applications */}
      <Section className="border-b border-line">
        <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Where it&apos;s used</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {p.applications.map((a) => (
              <li key={a} className="flex items-center gap-3 rounded-xl border border-line bg-white px-5 py-4">
                <Check className="h-4 w-4 shrink-0 text-leaf" />
                <span className="text-sm text-ink">{a}</span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
