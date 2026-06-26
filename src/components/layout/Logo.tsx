import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link href="/" className={cn("group inline-flex flex-col leading-none", className)} aria-label="Fripe — Industrial Wipers — home">
      <span
        className={cn(
          "font-display text-2xl font-extrabold tracking-tightish",
          dark ? "text-paper" : "text-ink",
        )}
      >
        fri<span className="text-leaf">pe</span>
      </span>
      <span
        className={cn(
          "mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.32em]",
          dark ? "text-paper/55" : "text-slate",
        )}
      >
        Industrial Wipers
      </span>
    </Link>
  );
}
