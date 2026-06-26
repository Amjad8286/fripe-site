import Image from "next/image";
import { ArrowUpRight, ArrowRight, ShieldCheck } from "lucide-react";
import { Container, Button } from "@/components/ui/primitives";
import { Mesh } from "@/components/ui/Mesh";
import { site } from "@/lib/site";

const trust = ["20+ years", "5 wiper lines", "4 warehouses", "PAN-India & export"];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <Mesh className="absolute -right-20 -top-24 h-[460px] w-[680px] opacity-[0.18]" />
      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-fern">
            <ShieldCheck className="h-3.5 w-3.5" />
            Industrial wipers · {site.address.city}, {site.address.country}
          </p>

          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tightish text-ink sm:text-6xl">
            Industrial cotton wipers,
            <br />
            <span className="text-fern">graded for quality</span> and
            <br className="hidden sm:block" /> supplied in bulk.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-slate">
            Fripe supplies absorbent, lint-controlled cotton wipers — t-shirt, hosiery, terry towel, fleece,
            flannel and cotton grades — to industry across India and overseas. 20+ years of experience and
            four warehouses keep your bulk orders moving.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="/contact" className="gap-1.5">
              Request a quote <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button href="/catalog.pdf" variant="ghost" className="gap-1.5">
              Download catalog <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6">
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-slate">
                <span className="h-1.5 w-1.5 rounded-full bg-leaf" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div className="relative overflow-hidden rounded-2xl border border-line shadow-[0_30px_60px_-30px_rgba(20,23,26,0.35)]">
            <Image
              src="/images/hero.webp"
              alt="Fripe — sorting and grading industrial cotton wipers for bulk supply"
              width={1000}
              height={600}
              priority
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-xl border border-line bg-white px-4 py-3 shadow-lg sm:-left-6">
            <p className="font-mono text-[10px] uppercase tracking-wide text-slate">Industry experience</p>
            <p className="font-display text-2xl font-extrabold text-ink">
              20<span className="text-leaf">+</span>
              <span className="ml-1 text-sm font-medium text-slate">years</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
