import { Hero } from "@/components/sections/Hero";
import { ProductLines } from "@/components/sections/ProductLines";
import { Process } from "@/components/sections/Process";
import { Stats, WhyFripe } from "@/components/sections/StatsWhy";
import { Sustainability, Industries } from "@/components/sections/SustainIndustries";
import { Faq } from "@/components/sections/Faq";
import { faqs } from "@/content/faqs";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqJsonLd } from "@/components/seo/JsonLd";

export default function HomePage() {
  return (
    <>
      <FaqJsonLd items={faqs.map((f) => ({ q: f.q, a: f.a }))} />
      <Hero />
      <ProductLines />
      <Stats />
      <WhyFripe />
      <Process />
      <Sustainability />
      <Industries />
      <Faq />
      <CtaBand />
    </>
  );
}
