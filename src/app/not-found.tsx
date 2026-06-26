import Link from "next/link";
import { Container } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm uppercase tracking-[0.2em] text-leaf">Error 404</p>
      <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tightish text-ink">Page not found</h1>
      <p className="mt-4 max-w-sm text-slate">
        That page isn&apos;t in our catalog. Let&apos;s get you back to something useful.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="rounded-full bg-leaf px-5 py-2.5 text-sm font-medium text-ink-deep hover:bg-fern hover:text-paper">
          Back home
        </Link>
        <Link href="/products" className="rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium text-ink hover:border-fern hover:text-fern">
          View products
        </Link>
      </div>
    </Container>
  );
}
