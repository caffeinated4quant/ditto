import { ShieldCheck, ArrowUpRight } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Cover Calculator", href: "#calculator" },
  { label: "Trust & Economics", href: "#economics" },
  { label: "Policyholder Checkup", href: "#checkup" },
  { label: "Partner & HR Portal", href: "#partners" },
  { label: "Advisory Promise", href: "#standard" },
];

export default function Footer() {
  return (
    <footer className="bg-emerald-deep text-ivory border-t border-gold/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-ivory/15">
          {/* Brand Summary */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-forest border border-gold/40">
                <span className="font-serif text-xl font-bold text-gold leading-none">
                  d
                </span>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold tracking-tight text-ivory leading-none">
                  Ditto <span className="text-sm font-sans font-medium text-gold">by Finshots</span>
                </p>
                <p className="text-[11px] text-ivory/65 mt-0.5">
                  IRDAI-Registered Advisory • Backed by Zerodha
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-ivory/75 max-w-md leading-relaxed">
              An interactive consumer &amp; partner experience prototype
              demonstrating how pull-only advisory, 15× cover diagnostics, and
              &lt;0.3% spam partner guardrails scale trust sustainably.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-forest/90 border border-gold/30 px-3.5 py-1.5 text-xs font-medium text-gold">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Zero Outbound Sales Calls • Strict Pull-Only Pledge</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Portal Sections
            </p>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm text-ivory/80 hover:text-gold transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Pitch / Case Attribution */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">
              Case Prototype Info
            </p>
            <div className="rounded-2xl bg-emerald-forest/80 border border-ivory/10 p-4 space-y-2 text-xs text-ivory/80">
              <p className="font-semibold text-ivory">
                Ditto by Finshots • Case Union 4.0 • Team Outbound Outliers
              </p>
              <p className="text-[11px] text-ivory/65 leading-relaxed">
                All case metrics (1,50,000 policyholders, 8.75× / 2.01× / 0.87×
                LTV:CAC, &lt;0.3% Spam SLA, CSAT ≥ 4.7/5) are modeled directly
                in this interactive prototype.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Credit Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65 text-center sm:text-left">
          <p className="font-medium text-ivory/85">
            Ditto by Finshots • Case Union 4.0 • Team Outbound Outliers
          </p>
          <p>
            Pull-Only Insurance Advisory • Built with Next.js App Router &amp;
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
