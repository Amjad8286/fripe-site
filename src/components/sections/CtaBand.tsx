import { ArrowUpRight } from "lucide-react";
import { Container, Button } from "@/components/ui/primitives";
import { Mesh } from "@/components/ui/Mesh";
import { site } from "@/lib/site";

export function CtaBand() {
  const wa = `https://wa.me/${site.whatsapp}`;
  return (
    <section className="relative overflow-hidden bg-leaf">
      <Mesh tone="paper" className="absolute inset-0 h-full w-full opacity-25" />
      <Container className="relative py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tightish text-ink-deep sm:text-[2.6rem] sm:leading-[1.04]">
              Need bulk wipers? Get a quote today.
            </h2>
            <p className="mt-3 text-ink-deep/75">
              Tell us the grade, quantity and delivery location — we&apos;ll handle the rest.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="dark" className="gap-1.5">
              Request a quote <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button
              href={wa}
              variant="ghost"
              className="border-ink-deep/20 bg-paper/80 text-ink-deep hover:border-ink-deep hover:text-ink-deep"
            >
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
