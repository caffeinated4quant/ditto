"use client";

import { useState } from "react";
import {
  PhoneOff,
  BookOpenCheck,
  Star,
  AlertTriangle,
  CheckCircle2,
  CalendarCheck,
  Shield,
  Sparkles,
  RotateCcw,
} from "lucide-react";

function formatIndianCover(lakhs) {
  if (lakhs >= 100) {
    const cr = (lakhs / 100).toFixed(2).replace(/\.00$/, "");
    return `₹${cr} Cr`;
  }
  return `₹${lakhs}L`;
}

const TIME_SLOTS = [
  "Today, 6:00 PM",
  "Tomorrow, 11:00 AM",
  "Saturday, 4:00 PM",
];

export default function HeroCalculator() {
  const [incomeLakhs, setIncomeLakhs] = useState(18);
  const [healthCoverLakhs, setHealthCoverLakhs] = useState(7);
  const [parentsCovered, setParentsCovered] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const recommendedTermLakhs = incomeLakhs * 15;
  const hasHealthGap = healthCoverLakhs < 10;
  const gapCount = (hasHealthGap ? 1 : 0) + (!parentsCovered ? 1 : 0);

  const incomeSliderPct = ((incomeLakhs - 6) / (60 - 6)) * 100;
  const healthSliderPct = (healthCoverLakhs / 35) * 100;

  return (
    <section
      id="calculator"
      className="scroll-mt-24 relative overflow-hidden bg-ivory pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-emerald-forest/10"
    >
      {/* Subtle ambient editorial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Narrative & Trust Cards */}
          <div className="lg:col-span-6 space-y-7 pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-light px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-forest">
              <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
              <span>Pull-Only Insurance Advisory • Zero Spam Pledge</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight text-emerald-forest">
                Insurance advice built on{" "}
                <span className="italic text-gold-dark">calm clarity</span>,
                never cold calls.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-emerald-forest/80 max-w-xl">
                Ditto flips Indian insurance distribution from pushy outbound
                telemarketing to pull-only trust. You initiate the conversation
                when ready—backed by plain-English policy research, salaried
                IRDAI-certified advisors, and lifelong claims support.
              </p>
            </div>

            {/* 3 Compact Trust Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl border border-emerald-forest/12 bg-ivory-card p-4 shadow-card hover:border-gold/50 transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-sage text-emerald-forest mb-3">
                  <PhoneOff className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-emerald-forest">
                  Zero Outbound Calls
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-emerald-forest/70">
                  We never buy lead lists or call uninvited. You control every
                  slot.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-forest/12 bg-ivory-card p-4 shadow-card hover:border-gold/50 transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold-light text-gold-dark mb-3">
                  <BookOpenCheck className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-emerald-forest">
                  Finshots × Zerodha Research
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-emerald-forest/70">
                  Unbiased term &amp; health breakdowns free of fine-print traps.
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-forest/12 bg-ivory-card p-4 shadow-card hover:border-gold/50 transition-colors">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-forest text-gold mb-3">
                  <Star className="h-4 w-4 fill-gold" />
                </div>
                <h2 className="text-sm font-bold text-emerald-forest">
                  4.8+ Advisor CSAT
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-emerald-forest/70">
                  Advisors earn bonuses for clarity &amp; satisfaction, never
                  quotas.
                </p>
              </div>
            </div>

            {/* Editorial Benchmark Strip */}
            <div className="rounded-2xl border border-emerald-forest/10 bg-ivory-warm/80 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-forest/60">
                  Active Policyholder Base
                </p>
                <p className="font-serif text-2xl font-bold text-emerald-forest">
                  1,50,000+ Families
                </p>
              </div>
              <div className="h-8 w-px bg-emerald-forest/15 hidden sm:block" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-forest/60">
                  Diagnostic Insight
                </p>
                <p className="text-xs sm:text-sm font-medium text-emerald-forest/85">
                  40% hold &lt;₹10L health cover • 30% lack parent cover
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Cover Gap & Family Protection Check */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-emerald-forest/15 bg-ivory-card p-5 sm:p-8 shadow-editorial">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-emerald-forest/10">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                    Interactive Diagnostic
                  </span>
                  <h2 className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-emerald-forest leading-tight">
                    Cover Gap &amp; Family Protection Check
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-sage px-3 py-1 text-xs font-semibold text-emerald-forest">
                  <Shield className="h-3.5 w-3.5 text-gold-dark" />
                  15× Income Rule
                </span>
              </div>

              {/* Inputs */}
              <div className="mt-6 space-y-6">
                {/* Annual Household Income Slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <label
                      htmlFor="income-slider"
                      className="text-sm font-semibold text-emerald-forest"
                    >
                      Annual Household Income
                    </label>
                    <span className="text-lg font-bold text-emerald-forest tabular-nums">
                      ₹{incomeLakhs}L{" "}
                      <span className="text-xs font-normal text-emerald-forest/60">
                        / year
                      </span>
                    </span>
                  </div>
                  <input
                    id="income-slider"
                    type="range"
                    min={6}
                    max={60}
                    step={1}
                    value={incomeLakhs}
                    onChange={(e) => setIncomeLakhs(Number(e.target.value))}
                    style={{
                      background: `linear-gradient(to right, #0F2A24 0%, #0F2A24 ${incomeSliderPct}%, #E6ECE9 ${incomeSliderPct}%, #E6ECE9 100%)`,
                    }}
                    className="ditto-slider"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] font-medium text-emerald-forest/55">
                    <span>₹6L</span>
                    <span>₹18L (Median Urban)</span>
                    <span>₹60L</span>
                  </div>
                </div>

                {/* Current Health Cover Slider */}
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <label
                      htmlFor="health-slider"
                      className="text-sm font-semibold text-emerald-forest"
                    >
                      Current Health Cover
                    </label>
                    <div className="flex items-center gap-2">
                      {hasHealthGap ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                          <AlertTriangle className="h-3 w-3" />
                          Gap (&lt;₹10L)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-sage px-2.5 py-0.5 text-[11px] font-semibold text-emerald-forest">
                          <CheckCircle2 className="h-3 w-3 text-emerald-forest" />
                          Adequate Base
                        </span>
                      )}
                      <span className="text-lg font-bold text-emerald-forest tabular-nums">
                        ₹{healthCoverLakhs}L
                      </span>
                    </div>
                  </div>
                  <input
                    id="health-slider"
                    type="range"
                    min={0}
                    max={35}
                    step={1}
                    value={healthCoverLakhs}
                    onChange={(e) =>
                      setHealthCoverLakhs(Number(e.target.value))
                    }
                    style={{
                      background: `linear-gradient(to right, ${
                        hasHealthGap ? "#C8963E" : "#0F2A24"
                      } 0%, ${
                        hasHealthGap ? "#C8963E" : "#0F2A24"
                      } ${healthSliderPct}%, #E6ECE9 ${healthSliderPct}%, #E6ECE9 100%)`,
                    }}
                    className="ditto-slider"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] font-medium text-emerald-forest/55">
                    <span>₹0 (Uninsured)</span>
                    <span className="text-gold-dark font-semibold">
                      ₹10L Threshold
                    </span>
                    <span>₹35L</span>
                  </div>
                </div>

                {/* Parents Coverage Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-ivory-warm p-4 border border-emerald-forest/10">
                  <div>
                    <p className="text-sm font-semibold text-emerald-forest">
                      Dedicated Parents Health Coverage
                    </p>
                    <p className="text-xs text-emerald-forest/65 mt-0.5">
                      30% of policyholder families leave parents uninsured
                    </p>
                  </div>
                  <div
                    role="group"
                    aria-label="Parents Coverage Toggle"
                    className="inline-flex rounded-xl bg-ivory-card p-1 border border-emerald-forest/15 shrink-0 self-start sm:self-center"
                  >
                    <button
                      type="button"
                      onClick={() => setParentsCovered(false)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        !parentsCovered
                          ? "bg-emerald-forest text-ivory shadow-sm"
                          : "text-emerald-forest/70 hover:text-emerald-forest"
                      }`}
                    >
                      Not Yet
                    </button>
                    <button
                      type="button"
                      onClick={() => setParentsCovered(true)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        parentsCovered
                          ? "bg-emerald-forest text-ivory shadow-sm"
                          : "text-emerald-forest/70 hover:text-emerald-forest"
                      }`}
                    >
                      Yes, Covered
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Diagnostic Card */}
              <div className="mt-6 rounded-2xl bg-emerald-forest text-ivory p-5 sm:p-6 border border-gold/30">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-ivory/15">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                      Live Tailored Diagnostic
                    </p>
                    <p className="text-xs text-ivory/75 mt-0.5">
                      Based on ₹{incomeLakhs}L income, ₹{healthCoverLakhs}L
                      health cover &amp; parent status
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      gapCount === 0
                        ? "bg-emerald-muted text-ivory border border-gold/40"
                        : "bg-gold text-emerald-deep"
                    }`}
                  >
                    {gapCount === 0
                      ? "Strong Shield"
                      : `${gapCount} Protection ${
                          gapCount === 1 ? "Gap" : "Gaps"
                        } Found`}
                  </span>
                </div>

                {/* Key Numbers */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="rounded-xl bg-emerald-muted/80 border border-ivory/10 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-ivory/70">
                      Recommended Term Cover (15×)
                    </p>
                    <p className="mt-1 font-serif text-3xl font-bold text-gold tabular-nums">
                      {formatIndianCover(recommendedTermLakhs)}
                    </p>
                    <p className="mt-1 text-[11px] text-ivory/75">
                      Pure term life cover to replace {incomeLakhs}L/yr income
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-muted/80 border border-ivory/10 p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-ivory/70">
                      Health Protection Status
                    </p>
                    <p className="mt-1 font-serif text-xl sm:text-2xl font-bold text-ivory">
                      {hasHealthGap
                        ? `Add ₹${Math.max(15, 25 - healthCoverLakhs)}L Super Top-Up`
                        : "Base Cover ≥ ₹10L Met"}
                    </p>
                    <p className="mt-1 text-[11px] text-ivory/75">
                      {hasHealthGap
                        ? "Matches the 40% cohort under ₹10L needing inflation cushion"
                        : "Verify zero room-rent capping & restoration benefits"}
                    </p>
                  </div>
                </div>

                {/* Tailored Recommendations */}
                <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-ivory/90">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                    <span>
                      Lock a pure term policy of{" "}
                      <strong className="text-gold">
                        {formatIndianCover(recommendedTermLakhs)}
                      </strong>{" "}
                      until age 60 (avoiding return-of-premium riders).
                    </span>
                  </li>
                  {hasHealthGap ? (
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        Your current ₹{healthCoverLakhs}L health cover is below
                        Ditto&apos;s ₹10L safety floor. A low-cost Super Top-Up
                        closes this gap without replacing your base insurer.
                      </span>
                    </li>
                  ) : (
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        Your ₹{healthCoverLakhs}L base cover clears the ₹10L
                        urban benchmark—check waiting periods &amp; NCB rules.
                      </span>
                    </li>
                  )}
                  {!parentsCovered ? (
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        Parents uninsured: separate senior policy recommended so
                        claims don&apos;t erode your family floater no-claim
                        bonus (30% policyholder gap).
                      </span>
                    </li>
                  ) : (
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                      <span>
                        Parents covered: audit co-pay clauses &amp; disease-wise
                        sub-limits during your annual checkup.
                      </span>
                    </li>
                  )}
                </ul>

                {/* Opt-in Booking Area */}
                <div className="mt-5 pt-4 border-t border-ivory/15">
                  {!bookingConfirmed ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-medium text-ivory/75 mr-1">
                          Pick your slot:
                        </span>
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors border ${
                              selectedSlot === slot
                                ? "bg-gold/20 border-gold text-gold"
                                : "bg-transparent border-ivory/20 text-ivory/75 hover:border-ivory/40"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setBookingConfirmed(true)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-emerald-deep shadow-sm hover:bg-[#d7a44b] transition-colors"
                      >
                        <CalendarCheck className="h-4 w-4" />
                        <span>Schedule Calm Advisor Call</span>
                      </button>
                      <p className="text-center text-[11px] text-ivory/65">
                        100% opt-in • Zero cold calls ever • No phone number
                        shared with third parties
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-emerald-muted border border-gold/50 p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-bold text-ivory">
                              Calm Advisor Slot Confirmed — Zero Cold Calls Ever
                            </p>
                            <p className="text-xs text-ivory/80 mt-0.5">
                              Reserved for{" "}
                              <span className="font-semibold text-gold">
                                {selectedSlot}
                              </span>{" "}
                              • Diagnostic Ref:{" "}
                              <span className="font-mono text-ivory">
                                DITTO-{incomeLakhs}L-{healthCoverLakhs}H
                              </span>
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBookingConfirmed(false)}
                          className="inline-flex items-center gap-1 rounded-lg border border-ivory/20 px-2.5 py-1 text-[11px] font-medium text-ivory/80 hover:text-ivory hover:border-ivory/40 transition-colors shrink-0"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Edit
                        </button>
                      </div>
                      <p className="text-[11px] text-ivory/75 leading-relaxed">
                        Your salaried IRDAI advisor will review your{" "}
                        {formatIndianCover(recommendedTermLakhs)} term target
                        {hasHealthGap ? " and Super Top-Up options" : ""} only
                        at your chosen slot—never before, never after.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
