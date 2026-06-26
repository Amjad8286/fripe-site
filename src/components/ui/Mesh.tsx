import { cn } from "@/lib/utils";

/**
 * Signature element: a fine woven-line motif echoing the original catalog's mesh pattern
 * and the textile/fiber subject. Used sparingly behind the hero and CTA band.
 */
export function Mesh({ className, tone = "leaf" }: { className?: string; tone?: "leaf" | "paper" }) {
  const stroke = tone === "leaf" ? "var(--leaf)" : "var(--paper)";
  return (
    <svg
      aria-hidden
      className={cn("pointer-events-none select-none", className)}
      viewBox="0 0 600 400"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <g stroke={stroke} strokeWidth="0.6" opacity="0.5">
        {Array.from({ length: 26 }).map((_, i) => {
          const y = i * 16;
          const amp = 26 + i * 1.5;
          return (
            <path
              key={i}
              d={`M-50 ${y} C 120 ${y - amp}, 240 ${y + amp}, 360 ${y - amp / 1.5} S 600 ${y + amp}, 700 ${y - amp / 2}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
