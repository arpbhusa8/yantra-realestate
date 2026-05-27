"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Buy", href: "/listings" },
  { label: "Exclusives", href: "/exclusives" },
  { label: "Neighborhoods", href: "/neighborhoods" },
  { label: "Advisors", href: "/agents" },
  { label: "Journal", href: "/journal" },
  { label: "Membership", href: "/membership" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color,padding] duration-500 ease-[var(--ease-editorial)]",
        scrolled
          ? "bg-bg/85 backdrop-blur-md border-b border-border py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="container-max flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-display text-2xl tracking-[-0.02em] leading-none"
          aria-label="Yantra home"
        >
          Yantra<span className="text-accent">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[12px] uppercase tracking-[0.18em] text-ink/80 hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link
            href="/login"
            className="text-[11px] uppercase tracking-[0.18em] text-ink/70 hover:text-ink transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/contact"
            className="text-[11px] uppercase tracking-[0.18em] border border-ink px-5 py-3 hover:bg-ink hover:text-bg transition-colors"
          >
            Speak to an advisor
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 -mr-2 text-ink"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-bg/95 backdrop-blur-md">
          <div className="container-max py-8 flex flex-col gap-5">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-display text-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="text-[11px] uppercase tracking-[0.18em] text-ink/70"
              >
                Sign in
              </Link>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="text-[11px] uppercase tracking-[0.18em] border border-ink px-5 py-3 text-center"
              >
                Speak to an advisor
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
