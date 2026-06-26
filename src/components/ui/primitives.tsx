import Link from "next/link";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-content px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)}>
      {children}
    </section>
  );
}

/** Eyebrow label — mono, references the catalog/manifest vocabulary. */
export function Eyebrow({ index, children }: { index?: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-fern">
      {index && <span className="text-slate">{index}</span>}
      <span className="h-px w-6 bg-leaf" aria-hidden />
      {children}
    </p>
  );
}

/** Signature device: spec tag carrying real packaging weights / properties. */
export function SpecTag({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide",
        dark ? "border-white/15 text-paper/80" : "border-line bg-white text-slate",
      )}
    >
      {children}
    </span>
  );
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "ghost" | "dark";
  className?: string;
  children: React.ReactNode;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({ href, variant = "primary", className, children, ...rest }: ButtonProps) {
  const styles = {
    primary:
      "bg-leaf text-ink-deep hover:bg-fern hover:text-paper shadow-[0_1px_0_rgba(0,0,0,0.04)]",
    dark: "bg-ink text-paper hover:bg-ink-deep",
    ghost: "border border-line bg-white text-ink hover:border-fern hover:text-fern",
  }[variant];
  const isInternal = href.startsWith("/") || href.startsWith("#");
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200",
    styles,
    className,
  );
  if (isInternal) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      {children}
    </a>
  );
}
