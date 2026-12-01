"use client";

import { useState } from "react";
import {
  TrendingUp,
  Handshake,
  AlertOctagon,
  ShieldCheck,
  Clock,
  RefreshCw,
  Users,
  Ban,
} from "lucide-react";

const CHANNELS = [
  {
    id: "existing",
    type: "pull",
    badge: "Highest Trust Compounder",
    title: "Existing Customers",
    ratio: "8.75x LTV:CAC",
    cac: "₹2,000",
    payback: "~6.0 months",
    conversion: "35%",
    renewal: "90%",
    highlight: "Opt-in only, capped at ~600 extra policies/mo",
    icon: Users,
    detail:
      "Served via zero-pressure policy checkups and post-claim concierge moments. Preserves advisor calm while compounding multi-line family protection.",
  },
  {
    id: "partnerships",
    type: "pull",
    badge: "Scalable B2B2C Pull",
    title: "Distribution Partnerships",
    ratio: "2.01x LTV:CAC",
    cac: "₹3,600",
    payback: "~14.5 months",
    conversion: "25%",
    renewal: "75%",
    highlight: "15% lifetime partner revenue share",
    icon: Handshake,
    detail:
      "Embedded natively inside Enterprise HR benefit portals and Wealth Fintech apps. Strict <0.3% spam complaint SLA ensures every entry remains pull-only.",
  },
  {
    id: "paid",
    type: "push",
    badge: "Negative Unit Economics",
    title: "Paid Digital Ads",
    ratio: "0.87x LTV:CAC",
    cac: "₹8,667 CAC vs ₹7,500 lifetime revenue",
    payback: "-₹1,167 net loss per policy",
    conversion: "15%",
    renewal: "70%",
    highlight:
      "Price-led ads (₹1 Cr from ₹550/mo) waste ₹600/call advisor slots — restricted to a small 90-day test",
    icon: AlertOctagon,
    detail:
      "Price-bait clicks attract low-intent comparison shoppers who consume expensive ₹600/call IRDAI advisor bandwidth, driving negative unit margins and weaker retention.",
  },
];

export default function ChannelEconomics() {
  const [viewMode, setViewMode] = useState("pull");

  const isPullView = viewMode === "pull";

  return (
    <section
      id="economics"
      className="scroll-mt-24 bg-ivory-warm/70 py-16 sm:py-24 border-b border-emerald-forest/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
              <TrendingUp className="h-3.5 w-3.5" />
              Trust &amp; Unit Economics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-emerald-forest">
              Why Ditto scales on pull-only trust, never price-bait volume.
            </h2>
            <p className="text-sm sm:text-base text-emerald-forest/75 leading-relaxed">
              Every uninvited cold call or ₹550/mo price-bait click burns
              high-skill ₹600/call advisor slots. Our unit economics prove why
              calm, opt-in channels outperform paid acquisition by up to 10×.
            </p>
          </div>

          {/* Interactive Toggle */}
          <div
            role="tablist"
            aria-label="Channel Economics View"
            className="inline-flex rounded-full bg-ivory-card p-1.5 border border-emerald-forest/15 shadow-card self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isPullView}
              onClick={() => setViewMode("pull")}
              className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                isPullView
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              Pull-Only Advisory Model
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isPullView}
              onClick={() => setViewMode("push")}
              className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                !isPullView
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              Why Push / Price-Bait Fails
            </button>
          </div>
        </div>

        {/* Dynamic Insight Callout */}
        <div
          className={`mb-10 rounded-2xl border p-5 sm:p-6 transition-colors ${
            isPullView
              ? "bg-emerald-forest text-ivory border-gold/30"
              : "bg-ivory-card text-emerald-forest border-gold/60 shadow-card"
          }`}
        >
          {isPullView ? (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-gold shrink-0 mt-0.5">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ivory">
                    Pull-Only Channels Deliver 2.01× to 8.75× LTV:CAC
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory/80 mt-1 max-w-3xl leading-relaxed">
                    When families initiate via Finshots content, policyholder
                    checkups, or vetted HR/Wealth partner embeds, advisor
                    conversion jumps to 25%–35% with 75%–90% annual renewal.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0 border-t md:border-t-0 md:border-l border-ivory/15 pt-3 md:pt-0 md:pl-6">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold">
                    Advisor Slot Value
                  </p>
                  <p className="font-serif text-2xl font-bold text-ivory">
                    ₹600 / call
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-gold">
                    Protected Capacity
                  </p>
                  <p className="font-serif text-2xl font-bold text-ivory">
                    ~600 / mo cap
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-800 shrink-0 mt-0.5">
                  <Ban className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-emerald-forest">
                    Price-Bait Ads (&ldquo;₹1 Cr from ₹550/mo&rdquo;) Lose
                    -₹1,167 Per Policy
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-forest/80 mt-1 max-w-3xl leading-relaxed">
                    At 15% conversion, every paid acquisition requires ~6.7
                    consultations—burning ₹600/call IRDAI advisor slots and
                    pushing CAC to ₹8,667 against ₹7,500 lifetime revenue. That
                    is why paid ads stay ring-fenced to a small 90-day test.
                  </p>
                </div>
              </div>
              <div className="shrink-0 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-900">
                  Net Policy Margin
                </p>
                <p className="font-serif text-2xl font-bold text-amber-900">
                  -₹1,167 loss
                </p>
              </div>
            </div>
          )}
        </div>

        {/* 3 Side-by-Side Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHANNELS.map((ch) => {
            const Icon = ch.icon;
            const isEmphasized =
              (isPullView && ch.type === "pull") ||
              (!isPullView && ch.type === "push");
            const isPaid = ch.id === "paid";

            return (
              <article
                key={ch.id}
                className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 ${
                  isEmphasized
                    ? isPaid
                      ? "bg-ivory-card border-amber-400 shadow-editorial ring-1 ring-amber-300/70"
                      : "bg-ivory-card border-emerald-forest/25 shadow-editorial ring-1 ring-gold/40"
                    : "bg-ivory-card/75 border-emerald-forest/10 opacity-85 hover:opacity-100"
                }`}
              >
                <div>
                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isPaid
                          ? "bg-amber-50 text-amber-900 border border-amber-200"
                          : "bg-emerald-sage text-emerald-forest"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {ch.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-emerald-forest">
                    {ch.title}
                  </h3>

                  {/* Hero LTV:CAC Ratio */}
                  <div className="mt-3 pb-4 border-b border-emerald-forest/10">
                    <span
                      className={`font-serif text-3xl sm:text-[2.1rem] font-bold tracking-tight ${
                        isPaid ? "text-amber-800" : "text-emerald-forest"
                      }`}
                    >
                      {ch.ratio}
                    </span>
                  </div>

                  {/* Exact Case Metrics Grid */}
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-emerald-forest/65 text-xs font-medium">
                        {isPaid ? "CAC vs Lifetime Rev" : "Customer Acq. Cost"}
                      </dt>
                      <dd className="font-semibold text-emerald-forest text-right">
                        {ch.cac}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-emerald-forest/65 text-xs font-medium inline-flex items-center gap-1">
                        <Clock className="h-3 w-3 text-gold-dark" />
                        {isPaid ? "Unit Economics" : "Payback Period"}
                      </dt>
                      <dd
                        className={`font-semibold text-right ${
                          isPaid ? "text-amber-800" : "text-emerald-forest"
                        }`}
                      >
                        {ch.payback}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-emerald-forest/65 text-xs font-medium">
                        Advisory Conversion
                      </dt>
                      <dd className="font-semibold text-emerald-forest">
                        {ch.conversion}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <dt className="text-emerald-forest/65 text-xs font-medium inline-flex items-center gap-1">
                        <RefreshCw className="h-3 w-3 text-gold-dark" />
                        Annual Renewal
                      </dt>
                      <dd className="font-semibold text-emerald-forest">
                        {ch.renewal}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Bottom Guardrail / Explanation */}
                <div className="mt-6 pt-4 border-t border-emerald-forest/10 space-y-2.5">
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-xs font-semibold leading-snug ${
                      isPaid
                        ? "bg-amber-50 text-amber-900 border border-amber-200"
                        : "bg-gold-light text-emerald-forest border border-gold/30"
                    }`}
                  >
                    {ch.highlight}
                  </div>
                  <p className="text-xs leading-relaxed text-emerald-forest/70">
                    {ch.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
