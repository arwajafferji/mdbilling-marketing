import Link from "next/link";
import Image from "next/image";
import { CalendarDays, ChevronDown, Menu, Phone, X } from "lucide-react";

import { services } from "@/data/services";
import { specialties } from "@/data/specialties";
import {
  BOOKING_LABEL,
  BOOKING_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

/**
 * Site header.
 *
 * Desktop (md+): horizontal nav with hover-revealed dropdowns under the
 * sections that have sub-pages (Services, Specialties). Pure CSS — uses
 * Tailwind's group-hover / group-focus-within so no client directive is needed.
 *
 * Mobile (<md): a full-width disclosure panel driven by a native <details>
 * element, which keeps this a server component — no client JS, no hydration
 * cost. Every page in the sitemap is reachable from it.
 *
 * The phone number is deliberately rendered at every breakpoint: calling is
 * the highest-converting action a visitor can take, and most visitors are
 * on a phone already.
 */

type NavLeaf = { label: string; href: string };
type NavNode = NavLeaf | { label: string; href: string; children: NavLeaf[] };

const nav: NavNode[] = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
  },
  {
    label: "Specialties",
    href: "/specialties",
    children: specialties.map((s) => ({
      label: s.name,
      href: `/specialties/${s.slug}`,
    })),
  },
  { label: "Process", href: "/process" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy-100 bg-white/90 backdrop-blur">
      <div className="container-xl flex h-20 items-center justify-between gap-3 md:h-28">
        <Link
          href="/"
          aria-label="MD Billing Experts — Home"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/logo-header.png"
            alt="MD Billing Experts"
            width={480}
            height={160}
            priority
            className="h-10 w-auto sm:h-11 md:h-14"
          />
        </Link>

        {/* ---------- desktop nav ---------- */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((n) =>
            "children" in n ? (
              <div key={n.href} className="group relative">
                <Link
                  href={n.href}
                  className="inline-flex items-center gap-1 text-sm font-medium text-navy-600 transition hover:text-navy-800"
                >
                  {n.label}
                  <ChevronDown
                    className="h-3.5 w-3.5 transition group-hover:rotate-180"
                    aria-hidden
                  />
                </Link>
                {/* Bridge keeps hover state alive between the trigger and the panel */}
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="min-w-[260px] rounded-xl border border-navy-100 bg-white p-2 shadow-lg ring-1 ring-black/5">
                    <Link
                      href={n.href}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wide text-crimson hover:bg-navy-50"
                    >
                      All {n.label.toLowerCase()} →
                    </Link>
                    <div className="my-1 h-px bg-navy-100" />
                    {n.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className="block rounded-lg px-3 py-2 text-sm text-navy-700 transition hover:bg-navy-50 hover:text-navy-900"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={n.href}
                href={n.href}
                className="text-sm font-medium text-navy-600 transition hover:text-navy-800"
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        {/* ---------- right-hand actions ---------- */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Icon-only below sm so the number never crowds a narrow header,
              but the tap target is always present. */}
          <a
            href={PHONE_HREF}
            aria-label={`Call MD Billing Experts at ${PHONE_DISPLAY}`}
            className="flex items-center gap-2 rounded-lg p-2 text-sm font-semibold text-navy-800 transition hover:bg-navy-50 sm:px-3"
          >
            <Phone className="h-5 w-5 shrink-0" aria-hidden />
            <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          </a>

          <Link
            href="/revenue-leakage-analysis"
            className="btn-primary hidden sm:inline-flex"
          >
            Free Audit
          </Link>

          {/* ---------- mobile disclosure ---------- */}
          <details className="group md:hidden [&_summary::-webkit-details-marker]:hidden">
            <summary
              aria-label="Open menu"
              className="flex cursor-pointer list-none items-center justify-center rounded-lg p-2 text-navy-800 transition hover:bg-navy-50"
            >
              <Menu className="h-6 w-6 group-open:hidden" aria-hidden />
              <X className="hidden h-6 w-6 group-open:block" aria-hidden />
            </summary>

            <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-navy-100 bg-white shadow-lg">
              <nav className="container-xl flex flex-col gap-1 py-4">
                {nav.map((n) =>
                  "children" in n ? (
                    <div key={n.href} className="py-1">
                      <Link
                        href={n.href}
                        className="block rounded-lg px-3 py-2 text-base font-semibold text-navy-800 hover:bg-navy-50"
                      >
                        {n.label}
                      </Link>
                      <div className="mt-1 flex flex-col border-l border-navy-100 pl-3">
                        {n.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className="rounded-lg px-3 py-2 text-sm text-navy-600 hover:bg-navy-50 hover:text-navy-900"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={n.href}
                      href={n.href}
                      className="rounded-lg px-3 py-2 text-base font-semibold text-navy-800 hover:bg-navy-50"
                    >
                      {n.label}
                    </Link>
                  ),
                )}

                <div className="my-2 h-px bg-navy-100" />

                <Link href="/houston" className="rounded-lg px-3 py-2 text-base font-semibold text-navy-800 hover:bg-navy-50">
                  Houston
                </Link>
                <Link href="/service-areas" className="rounded-lg px-3 py-2 text-base font-semibold text-navy-800 hover:bg-navy-50">
                  Service Areas
                </Link>

                <Link
                  href="/revenue-leakage-analysis"
                  className="btn-primary mt-3 justify-center"
                >
                  Get My Free Revenue Leakage Analysis
                </Link>
                <a
                  href={PHONE_HREF}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-navy-200 px-3 py-3 text-base font-semibold text-navy-800"
                >
                  <Phone className="h-5 w-5" aria-hidden />
                  {PHONE_DISPLAY}
                </a>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-navy-200 px-3 py-3 text-base font-semibold text-navy-800"
                >
                  <CalendarDays className="h-5 w-5" aria-hidden />
                  {BOOKING_LABEL}
                </a>
              </nav>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
