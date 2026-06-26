import Image from "next/image";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    index: "01",
    name: "Sourcing",
    image: "/images/process/sourcing.webp",
    body: "Reclaimed cotton garments and textiles collected from reliable, traceable sources.",
  },
  {
    index: "02",
    name: "Sorting",
    image: "/images/process/sorting.webp",
    body: "Hand-sorted by fabric type, colour and grade — t-shirt, hosiery, fleece, flannel and more.",
  },
  {
    index: "03",
    name: "Cutting",
    image: "/images/process/cutting.webp",
    body: "Cut to usable wiper sizes and inspected for lint, hard objects and absorbency.",
  },
  {
    index: "04",
    name: "Baling",
    image: "/images/process/recycling.webp",
    body: "Pressed and baled for bulk dispatch — ready for PAN-India delivery and export.",
  },
];

export function Process() {
  return (
    <Section id="process" className="border-b border-line">
      <Container>
        <div className="max-w-xl">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
            From reclaimed cotton to graded wiper, in four controlled steps.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.index} delay={i * 80}>
              <div className="group flex h-full flex-col">
                <div className="relative aspect-[5/4] overflow-hidden rounded-xl border border-line">
                  <Image
                    src={s.image}
                    alt={`${s.name} — Fripe process`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute left-3 top-2 font-mono text-sm font-medium text-paper drop-shadow">
                    {s.index}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{s.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
