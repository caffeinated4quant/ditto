"use client";

import { useState } from "react";
import { Menu, X, ShieldCheck, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Cover Calculator", href: "#calculator" },
  { label: "Trust & Economics", href: "#economics" },
  { label: "Policyholder Checkup", href: "#checkup" },
  { label: "Partner & HR Portal", href: "#partners" },
  { label: "Advisory Promise", href: "#standard" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Trust Banner */}
      <div className="bg-emerald-forest text-ivory border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-medium tracking-wide text-ivory/95 text-center">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>IRDAI-Registered Advisory</span>
            </span>
            <span className="hidden sm:inline text-gold/70">|</span>
            <span>Backed by Zerodha • Built by Finshots</span>
            <span className="hidden md:inline text-gold/70">|</span>
            <span className="text-gold font-semibold">
              Strict No-Spam &amp; Zero Outbound Sales Calls
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="bg-ivory/95 backdrop-blur-md border-b border-emerald-forest/10 transition-colors"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
            {/* Brand Lockup */}
            <a
              href="#"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="Ditto by Finshots Home"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-forest text-ivory shadow-sm border border-gold/30 group-hover:border-gold transition-colors">
                <span className="font-serif text-xl font-bold leading-none tracking-tight text-gold">
                  d
                </span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-2xl font-bold tracking-tight text-emerald-forest leading-none">
                    Ditto
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-widest text-gold-dark">
                    by Finshots
                  </span>
                </div>
                <span className="text-[10px] text-emerald-forest/60 tracking-wide hidden sm:block">
                  Calm Insurance Advisory
                </span>
              </div>
            </a>

            {/* Desktop Smooth-Scroll Links */}
            <div className="hidden lg:flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-emerald-forest/80 hover:text-emerald-forest transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-gold hover:after:w-full after:transition-all after:duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right CTA Pill & Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="#calculator"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-forest px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-ivory shadow-sm hover:bg-emerald-muted border border-emerald-forest hover:border-gold/50 transition-all"
              >
                <span>Check My Cover</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-emerald-forest hover:bg-emerald-forest/5 border border-emerald-forest/15 transition-colors"
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-emerald-forest/10 bg-ivory px-4 py-4 space-y-2 shadow-editorial">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-emerald-forest hover:bg-ivory-warm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
