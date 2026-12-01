"use client";

import { useState } from "react";
import {
  Building2,
  Landmark,
  ShieldCheck,
  Lock,
  CalendarRange,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const GUARDRAILS = [
  {
    icon: ShieldCheck,
    title: "<0.3% Spam Complaint SLA",
    desc: "Contractual quality ceiling with automatic traffic freeze if complaint rates ever cross 0.3%.",
  },
  {
    icon: Lock,
    title: "Pull-Only Entry",
    desc: "Zero bulk CSV lead-list transfers. Employees and investors opt in only at moments of need.",
  },
  {
    icon: CalendarRange,
    title: "8–10 Week Structured Launch",
    desc: "Dedicated co-branded sandbox, compliance sign-off, and salaried advisor capacity calibration.",
  },
];

export default function PartnerPortal() {
  const [partnerMode, setPartnerMode] = useState("hr");
  const [demoStep, setDemoStep] = useState("idle"); // "idle" | "selecting" | "booked"
  const [selectedTopic, setSelectedTopic] = useState("Top-Up Beyond Group Cover");

  const isHR = partnerMode === "hr";

  const handleModeSwitch = (mode) => {
    setPartnerMode(mode);
    setDemoStep("idle");
    setSelectedTopic(
      mode === "hr"
        ? "Top-Up Beyond Group Cover"
        : "15× Income Term Shield Audit"
    );
  };

  return (
    <section
      id="partners"
      className="scroll-mt-24 bg-ivory-warm/70 py-16 sm:py-24 border-b border-emerald-forest/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
              <Building2 className="h-3.5 w-3.5" />
              B2B2C Distribution Partnerships (2.01× LTV:CAC)
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-emerald-forest">
              Native partner embeds built on contractual zero-spam SLAs.
            </h2>
            <p className="text-sm sm:text-base text-emerald-forest/75 leading-relaxed">
              Partnering with progressive employers and wealth platforms (15%
              lifetime partner revenue share) without ever handing over customer
              phone numbers for cold calling.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Partner Widget Switcher"
            className="inline-flex flex-col sm:flex-row rounded-2xl sm:rounded-full bg-ivory-card p-1.5 border border-emerald-forest/15 shadow-card self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isHR}
              onClick={() => handleModeSwitch("hr")}
              className={`inline-flex items-center gap-2 rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                isHR
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              <Building2 className="h-4 w-4" />
              Enterprise HR Benefits Portal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isHR}
              onClick={() => handleModeSwitch("wealth")}
              className={`inline-flex items-center gap-2 rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                !isHR
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              <Landmark className="h-4 w-4" />
              Wealth Fintech Risk-Shield Widget
            </button>
          </div>
        </div>

        {/* 3 Contractual Trust Guardrails */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {GUARDRAILS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-emerald-forest/12 bg-ivory-card p-5 shadow-card"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-forest text-gold shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-emerald-forest">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-emerald-forest/75">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Realistic Embedded Widget Preview */}
        <div className="rounded-3xl border border-emerald-forest/15 bg-ivory-card p-5 sm:p-8 shadow-editorial">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-emerald-forest/10">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-forest/30" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-forest" />
              <span className="ml-2 text-xs font-mono text-emerald-forest/65">
                {isHR
                  ? "benefits.acme-tech.internal/insurance-shield"
                  : "app.wealthpartner.in/portfolio/risk-shield"}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-light border border-gold/40 px-3 py-1 text-[11px] font-semibold text-emerald-forest">
              <Sparkles className="h-3 w-3 text-gold-dark" />
              Live Embedded Widget Preview
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Context Frame Left */}
            <div className="lg:col-span-6 space-y-4">
              {isHR ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                    Host Context • Employee Benefits Dashboard
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald-forest">
                    &ldquo;Your ₹5L employer cover stops if you switch jobs.&rdquo;
                  </h3>
                  <p className="text-sm text-emerald-forest/75 leading-relaxed">
                    Employees see Ditto natively inside their annual benefits
                    hub—with instant visibility into corporate policy gaps
                    (waiting periods, ₹5L caps, parent exclusions) and a
                    voluntary opt-in review.
                  </p>
                  <div className="rounded-2xl bg-ivory-warm p-4 border border-emerald-forest/10 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        Group Mediclaim (Corporate)
                      </span>
                      <span className="font-semibold text-emerald-forest">
                        ₹5,00,000 Active
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        Portable Personal Base + Top-Up
                      </span>
                      <span className="font-semibold text-amber-800">
                        Not Linked Yet
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        HR Data Shared With Ditto
                      </span>
                      <span className="font-semibold text-emerald-forest">
                        None (Pull-Only Entry)
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">
                    Host Context • Mutual Fund &amp; Equity Portfolio
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald-forest">
                    &ldquo;Protect your ₹42L compounding portfolio from one
                    hospital bill.&rdquo;
                  </h3>
                  <p className="text-sm text-emerald-forest/75 leading-relaxed">
                    Triggered calmly inside wealth-management milestone cards—so
                    high-intent investors protect SIPs with pure term life and
                    super top-up health cover without predatory telemarketing.
                  </p>
                  <div className="rounded-2xl bg-ivory-warm p-4 border border-emerald-forest/10 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        Tracked Long-Term Portfolio
                      </span>
                      <span className="font-semibold text-emerald-forest">
                        ₹42,60,000
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        Emergency Liquidity Shock Risk
                      </span>
                      <span className="font-semibold text-amber-800">
                        Health Cover Unverified
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-forest/70">
                        Partner Revenue Share
                      </span>
                      <span className="font-semibold text-emerald-forest">
                        15% Lifetime • &lt;0.3% Spam SLA
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Interactive Embedded Ditto Card Right */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-emerald-forest text-ivory p-6 border border-gold/40 shadow-editorial space-y-5">
                <div className="flex items-center justify-between gap-2 border-b border-ivory/15 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold text-emerald-deep font-serif font-bold text-lg">
                      d
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ivory leading-none">
                        Ditto Risk-Shield
                      </p>
                      <p className="text-[11px] text-ivory/70 mt-0.5">
                        {isHR
                          ? "Embedded HR Benefits Desk"
                          : "Embedded Wealth Protection Desk"}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-muted border border-gold/40 px-2.5 py-1 text-[10px] font-semibold text-gold">
                    Pull-Only • 0 Cold Calls
                  </span>
                </div>

                {demoStep === "idle" && (
                  <div className="space-y-4">
                    <p className="text-sm text-ivory/90 leading-relaxed">
                      {isHR
                        ? "Want an IRDAI advisor to check if your corporate health plan leaves your family or parents exposed?"
                        : "Before redeeming investments for medical emergencies, verify whether your term & health shield covers 15× income."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setDemoStep("selecting")}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-emerald-deep hover:bg-[#d7a44b] transition-colors"
                    >
                      <span>Preview Opt-In Booking</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-center text-[11px] text-ivory/65">
                      Clicking initiates a private session—your contact details
                      are never pre-shared by the partner.
                    </p>
                  </div>
                )}

                {demoStep === "selecting" && (
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Step 1 of 1: Choose What You Want Checked
                    </p>
                    <div className="space-y-2">
                      {(isHR
                        ? [
                            "Top-Up Beyond Group Cover",
                            "Parents Senior Health Plan",
                            "Personal Term Life Portability",
                          ]
                        : [
                            "15× Income Term Shield Audit",
                            "₹25L Super Top-Up Check",
                            "Existing Policy Fine-Print Review",
                          ]
                      ).map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedTopic(topic)}
                          className={`w-full flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold border transition-colors ${
                            selectedTopic === topic
                              ? "bg-emerald-muted border-gold text-gold"
                              : "bg-transparent border-ivory/15 text-ivory/80 hover:border-ivory/35"
                          }`}
                        >
                          <span>{topic}</span>
                          {selectedTopic === topic && (
                            <CheckCircle2 className="h-4 w-4 text-gold" />
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => setDemoStep("booked")}
                        className="flex-1 rounded-full bg-gold px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-deep hover:bg-[#d7a44b] transition-colors"
                      >
                        Confirm Opt-In Slot
                      </button>
                      <button
                        type="button"
                        onClick={() => setDemoStep("idle")}
                        className="rounded-full border border-ivory/25 px-4 py-2.5 text-xs font-semibold text-ivory/80 hover:text-ivory transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {demoStep === "booked" && (
                  <div className="rounded-xl bg-emerald-muted border border-gold/50 p-4 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-ivory">
                          Partner Opt-In Session Confirmed
                        </p>
                        <p className="text-xs text-ivory/80 mt-1 leading-relaxed">
                          Topic:{" "}
                          <strong className="text-gold">{selectedTopic}</strong>
                          . Logged under{" "}
                          <span className="font-mono">
                            {isHR ? "HR-EMBED-PULL" : "WEALTH-EMBED-PULL"}
                          </span>{" "}
                          with &lt;0.3% spam SLA protection active.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDemoStep("idle")}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold hover:underline"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Reset Widget Demo
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
