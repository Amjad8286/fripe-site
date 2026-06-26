import Link from "next/link";
import { MapPin, Phone, Mail, Warehouse } from "lucide-react";
import { Logo } from "./Logo";
import { Container } from "@/components/ui/primitives";
import { site, mainNav } from "@/lib/site";
import { productLines } from "@/content/products";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-deep text-paper">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/60">{site.slogan}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-leaf">
              {site.yearsExperience}+ years · PAN-India &amp; export
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              {mainNav.map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="transition-colors hover:text-leaf">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Products</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              {productLines.map((p) => (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="transition-colors hover:text-leaf">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/45">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-paper/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  Head Office: {site.address.city}, {site.address.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Warehouse className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>{site.warehouses.join(" · ")}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  <a href={`tel:${site.phoneHref}`} className="hover:text-leaf">
                    {site.phone}
                  </a>
                  <br />
                  <a href={`tel:${site.phoneAltHref}`} className="hover:text-leaf">
                    {site.phoneAlt}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                <span>
                  <a href={`mailto:${site.email}`} className="hover:text-leaf">
                    {site.email}
                  </a>
                  <br />
                  <a href={`mailto:${site.emailAlt}`} className="hover:text-leaf">
                    {site.emailAlt}
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>{site.name} — {site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
