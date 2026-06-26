import Image from "next/image";
import { Recycle, ArrowUpRight } from "lucide-react";
import { Container, Section, Eyebrow, Button } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/lib/site";

export function Sustainability() {
  return (
    <Section id="sustainability" className="border-b border-line">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 overflow-hidden rounded-2xl border border-line lg:order-1">
          <Image
            src="/images/fibers/fibers-strip.webp"
            alt="Reclaimed cotton textiles being graded into industrial wipers"
            width={1200}
            height={370}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="order-1 lg:order-2">
          <Eyebrow>Reuse by design</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
            Giving cotton textiles a second working life.
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-slate">
            Reclaimed cotton garments that would otherwise go to waste are sorted, cut and graded into clean,
            absorbent industrial wipers. It keeps usable textiles out of landfill and puts them back to work
            across factories, garages and workshops.
          </p>
          <div className="mt-7 flex items-center gap-5 rounded-xl border border-line bg-white p-5">
            <Recycle className="h-9 w-9 shrink-0 text-leaf" />
            <p className="text-sm text-slate">
              Reuse and quality go hand in hand — every wiper is inspected so a sustainable choice never costs
              you performance.
            </p>
          </div>
          <Button href="/about" variant="ghost" className="mt-7 gap-1.5">
            More about Fripe <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </Section>
  );
}

export function Industries() {
  return (
    <Section id="industries" className="border-b border-line">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <Eyebrow>Industries served</Eyebrow>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
              Trusted across the sectors that rely on industrial wipers.
            </h2>
          </div>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <div key={ind.name} className="group bg-paper p-7 transition-colors hover:bg-white">
              <h3 className="font-display text-lg font-bold text-ink">{ind.name}</h3>
              <p className="mt-1.5 font-mono text-xs uppercase tracking-wide text-slate">{ind.note}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
