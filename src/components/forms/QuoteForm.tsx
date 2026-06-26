"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { productLines } from "@/content/products";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  company: z.string().min(2, "Please enter your company."),
  email: z.string().email("Enter a valid email."),
  country: z.string().min(2, "Where should we ship?"),
  product: z.string().min(1, "Choose a product line."),
  type: z.enum(["quote", "sample", "partner"]),
  quantity: z.string().optional(),
  message: z.string().max(1200).optional(),
  // honeypot
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-slate/60 focus:border-fern";
const label = "mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-slate";

export function QuoteForm({
  defaultProduct = "",
  defaultType = "quote",
}: {
  defaultProduct?: string;
  defaultType?: "quote" | "sample" | "partner";
}) {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { product: defaultProduct, type: defaultType },
  });

  async function onSubmit(values: FormValues) {
    if (values.website) return; // honeypot tripped
    try {
      await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      setDone(true);
    } catch {
      setDone(true); // demo: optimistic; wire real error handling to your CRM
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leaf">
          <Check className="h-6 w-6 text-ink-deep" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">Request received</h3>
        <p className="mx-auto mt-2 max-w-sm text-slate">
          Thanks — our team will get back to you shortly with pricing and availability. For a faster response
          you can also reach us on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-line bg-white p-6 sm:p-8" noValidate>
      {/* Honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">Full name</label>
          <input id="name" className={field} placeholder="Your full name" {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="company">Company</label>
          <input id="company" className={field} placeholder="Your company name" {...register("company")} />
          {errors.company && <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="email">Work email</label>
          <input id="email" type="email" className={field} placeholder="you@company.com" {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="country">Delivery location</label>
          <input id="country" className={field} placeholder="City / country" {...register("country")} />
          {errors.country && <p className="mt-1 text-xs text-red-600">{errors.country.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="product">Product line</label>
          <select id="product" className={field} {...register("product")}>
            <option value="">Select a line…</option>
            {productLines.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.product && <p className="mt-1 text-xs text-red-600">{errors.product.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="type">Request type</label>
          <select id="type" className={field} {...register("type")}>
            <option value="quote">Request a quote</option>
            <option value="sample">Request samples</option>
            <option value="partner">Become a distributor</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="quantity">Estimated quantity (optional)</label>
          <input id="quantity" className={field} placeholder="e.g. 500 kg / month" {...register("quantity")} />
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="message">Details (optional)</label>
          <textarea
            id="message"
            rows={4}
            className={cn(field, "resize-none")}
            placeholder="Grades, pack size, target timeline, delivery terms…"
            {...register("message")}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3.5 text-sm font-medium text-ink-deep transition-colors hover:bg-fern hover:text-paper disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {isSubmitting ? "Sending…" : "Send request"}
      </button>
      <p className="mt-3 text-xs text-slate">We reply within 24 hours. Your details are used only to respond to this request.</p>
    </form>
  );
}
