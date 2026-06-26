"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { faqs } from "@/content/faqs";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" className="border-b border-line">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Buyer questions</Eyebrow>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tightish text-ink sm:text-[2.6rem] sm:leading-[1.05]">
            The things procurement teams ask first.
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg font-semibold text-ink">{f.q}</span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 text-fern transition-transform duration-300",
                      isOpen && "rotate-45",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]",
                  )}
                >
                  <p className="overflow-hidden text-slate">{f.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
