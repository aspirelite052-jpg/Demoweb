"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPhoneTel, navLinks, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-steel-200 bg-surface shadow-industrial">
      {/* Utility bar */}
      <div className="border-b border-steel-800 bg-primary">
        <div className="container-industrial flex min-h-[36px] items-center justify-between gap-4 py-2 text-xs text-steel-300 sm:text-[13px]">
          <span className="hidden truncate font-medium sm:inline">
            {siteConfig.address.region} · {siteConfig.address.countryName}
          </span>
          <a
            href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}
            className="ml-auto inline-flex min-h-[44px] items-center gap-2 font-semibold text-primary-foreground transition-colors hover:text-accent sm:ml-0"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            {siteConfig.phones[0]}
          </a>
        </div>
      </div>

      <div className="container-industrial flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="group flex min-h-[44px] flex-col justify-center"
        >
          <span className="font-heading text-lg font-bold leading-none tracking-tight text-primary sm:text-xl">
            {siteConfig.shortName}
          </span>
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:block">
            Industrial &amp; Engineering Supply
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const isQuote = link.href === "/quote";
            if (isQuote) return null;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-4 py-2 font-heading text-[13px] font-semibold uppercase tracking-wider transition-colors",
                  isActive
                    ? "text-accent after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-accent"
                    : "text-steel-600 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="cta" size="default">
            <Link href="/quote">Request a Quote</Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-industrial border border-steel-200 bg-steel-50 text-primary lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-steel-200 bg-surface lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="container-industrial flex flex-col gap-1 py-4 pb-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-[48px] items-center rounded-industrial px-4 font-heading text-sm font-semibold tracking-wide transition-colors",
                  pathname === link.href
                    ? "border-l-[3px] border-l-accent bg-accent-muted pl-[13px] text-primary"
                    : "text-steel-600 hover:bg-steel-50 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button asChild variant="outline" size="lg" className="w-full">
                <a href={`tel:${formatPhoneTel(siteConfig.phones[0])}`}>Call</a>
              </Button>
              <Button asChild variant="cta" size="lg" className="w-full">
                <Link href="/quote" onClick={() => setOpen(false)}>
                  Get Quote
                </Link>
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
