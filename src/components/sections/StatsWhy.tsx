import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { StatCounter } from "@/components/ui/StatCounter";
import { Mesh } from "@/components/ui/Mesh";
import { Reveal } from "@/components/ui/Reveal";
import { stats, advantages } from "@/lib/site";

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink-deep text-paper">
      <Mesh tone="leaf" className="absolute inset-0 h-full w-full opacity-[0.12]" />
      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-white/15 pl-5">
              <p className="font-display text-4xl font-extrabold tracking-tightish text-leaf sm:text-5xl">
                <StatCounter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-paper">{s.label}</p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-paper/45">{s.sub}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function WhyFripe() {
  return (
    <Section id="why" className="border-b border-line">
      <Container>
        <div className="max-w-xl">
          <Eyebrow>Why buyers choose Fripe</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
            Built for buyers who need bulk wipers, on time, every time.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a, i) => (
            <Reveal key={a.title} delay={(i % 3) * 70} className="bg-paper p-7">
              <p className="font-mono text-xs text-leaf">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-display text-lg font-bold text-ink">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{a.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
