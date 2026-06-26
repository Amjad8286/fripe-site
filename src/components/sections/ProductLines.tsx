import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Eyebrow, SpecTag } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { productLines } from "@/content/products";

export function ProductLines() {
  return (
    <Section id="products" className="border-b border-line">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Eyebrow>Five wiper lines</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
              One supplier for every grade of cotton wiper.
            </h2>
          </div>
          <p className="max-w-sm text-slate">
            From soft t-shirt and hosiery cloths to heavy-duty fleece and cotton — each grade is sorted,
            inspected and supplied in bulk to your specification.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {productLines.map((p, i) => (
            <Reveal key={p.slug} delay={i * 90}>
              <Link
                href={`/products/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(20,23,26,0.4)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 font-mono text-xs text-paper/90 mix-blend-difference">
                    {p.index}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-ink">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate">{p.short}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.specs.slice(0, 3).map((s) => (
                      <SpecTag key={s}>{s}</SpecTag>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-fern">
                    Explore line
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
