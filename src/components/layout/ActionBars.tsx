"use client";

import Link from "next/link";
import { MessageCircle, FileText } from "lucide-react";
import { site } from "@/lib/site";

export function WhatsAppFab() {
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello Fripe, I would like to request a quote.",
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-leaf px-4 py-3 text-sm font-medium text-ink-deep shadow-lg shadow-leaf/25 transition-transform hover:scale-[1.03] md:inline-flex"
    >
      <MessageCircle className="h-5 w-5" />
      WhatsApp
    </a>
  );
}

/** Sticky bottom action bar — mobile only, keeps conversion one thumb-tap away. */
export function MobileActionBar() {
  const wa = `https://wa.me/${site.whatsapp}`;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-paper/95 backdrop-blur md:hidden">
      <a href={wa} className="flex flex-col items-center gap-1 py-2.5 text-[11px] text-ink">
        <MessageCircle className="h-5 w-5 text-fern" />
        WhatsApp
      </a>
      <a href="/catalog.pdf" className="flex flex-col items-center gap-1 border-x border-line py-2.5 text-[11px] text-ink">
        <FileText className="h-5 w-5 text-fern" />
        Catalog
      </a>
      <Link href="/contact" className="flex flex-col items-center gap-1 bg-leaf py-2.5 text-[11px] font-medium text-ink-deep">
        <span className="text-base leading-none">→</span>
        Get a quote
      </Link>
    </div>
  );
}
