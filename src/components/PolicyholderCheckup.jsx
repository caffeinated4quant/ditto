"use client";

import { useState } from "react";
import {
  HeartPulse,
  ShieldAlert,
  UserCheck,
  CheckCircle2,
  Copy,
  Check,
  MessageSquareHeart,
  Lock,
  Sparkles,
  FileCheck2,
} from "lucide-react";

const REFERRAL_NOTE = `Hey! Sharing this calmly since we just wrapped a smooth health claim with Ditto (by Finshots). What I appreciated most: zero cold calls, plain-English policy help, and their claims desk handled the hospital paperwork end-to-end. If you're ever reviewing term or health cover for your family, you can book a 100% no-pressure slot here: https://joinditto.in`;

export default function PolicyholderCheckup() {
  const [activeTab, setActiveTab] = useState("checkup");
  const [selectedGaps, setSelectedGaps] = useState({
    superTopUp: true,
    parentsCover: true,
  });
  const [preferredChannel, setPreferredChannel] = useState(
    "In-Portal Async Audit"
  );
  const [reviewRequested, setReviewRequested] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggleGap = (key) => {
    setSelectedGaps((prev) => ({ ...prev, [key]: !prev[key] }));
    if (reviewRequested) setReviewRequested(false);
  };

  const handleCopyNote = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(REFERRAL_NOTE);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = REFERRAL_NOTE;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <section
      id="checkup"
      className="scroll-mt-24 bg-ivory py-16 sm:py-24 border-b border-emerald-forest/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
              <HeartPulse className="h-3.5 w-3.5" />
              1,50,000 Active Policyholders
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-emerald-forest">
              Opt-in policyholder checkups &amp; calm claims concierge.
            </h2>
            <p className="text-sm sm:text-base text-emerald-forest/75 leading-relaxed">
              Our highest-trust growth engine (8.75× LTV:CAC) never interrupts
              existing customers with outbound pitches. Families initiate annual
              gap audits and share referrals only after moments of genuine
              clarity.
            </p>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Policyholder Experience Tabs"
            className="inline-flex flex-col sm:flex-row rounded-2xl sm:rounded-full bg-ivory-warm p-1.5 border border-emerald-forest/15 self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "checkup"}
              onClick={() => setActiveTab("checkup")}
              className={`rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all text-left sm:text-center ${
                activeTab === "checkup"
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              Opt-In Policyholder Health Check
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "claims"}
              onClick={() => setActiveTab("claims")}
              className={`rounded-xl sm:rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all text-left sm:text-center ${
                activeTab === "claims"
                  ? "bg-emerald-forest text-ivory shadow-sm"
                  : "text-emerald-forest/75 hover:text-emerald-forest"
              }`}
            >
              Smooth Claim → Opt-In Family Referral
            </button>
          </div>
        </div>

        {/* Tab 1: Opt-In Policyholder Health Check */}
        {activeTab === "checkup" ? (
          <div className="rounded-3xl border border-emerald-forest/15 bg-ivory-card p-5 sm:p-8 lg:p-10 shadow-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Simulated Dashboard Left */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-emerald-forest/10">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-gold-dark">
                      Simulated Policyholder Vault • Ananya &amp; Rohan M.
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-emerald-forest">
                      Annual Coverage Audit (FY 2026–27)
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-sage px-3 py-1 text-xs font-semibold text-emerald-forest">
                    <Lock className="h-3 w-3 text-gold-dark" />
                    Opt-In Channel Only
                  </span>
                </div>

                {/* Two Core Protection Gaps */}
                <div className="space-y-4">
                  {/* Gap 1: 40% holding < ₹10L */}
                  <div
                    onClick={() => toggleGap("superTopUp")}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleGap("superTopUp");
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                      selectedGaps.superTopUp
                        ? "border-gold bg-gold-light/60 shadow-sm"
                        : "border-emerald-forest/15 bg-ivory hover:border-emerald-forest/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-900 shrink-0 mt-0.5">
                          <ShieldAlert className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                              40% Cohort Gap
                            </span>
                            <span className="text-xs font-medium text-emerald-forest/65">
                              Current Base Cover: ₹7.5L
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-base font-bold text-emerald-forest">
                            Health Cover Under ₹10L — Add Super Top-Up
                          </h4>
                          <p className="mt-1 text-xs sm:text-sm text-emerald-forest/75 leading-relaxed">
                            40% of existing policyholders hold under ₹10L health
                            cover. A ₹25L Super Top-Up (above your ₹7.5L
                            deductible) raises metro hospitalization safety at
                            ~₹2,800/yr without switching your base policy.
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={selectedGaps.superTopUp}
                        onChange={() => {}}
                        aria-label="Include Super Top-Up Gap in review"
                        className="h-5 w-5 rounded border-emerald-forest/30 accent-emerald-forest mt-1 shrink-0"
                      />
                    </div>
                  </div>

                  {/* Gap 2: 30% without dedicated senior cover */}
                  <div
                    onClick={() => toggleGap("parentsCover")}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleGap("parentsCover");
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-5 transition-all ${
                      selectedGaps.parentsCover
                        ? "border-gold bg-gold-light/60 shadow-sm"
                        : "border-emerald-forest/15 bg-ivory hover:border-emerald-forest/30"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-forest text-gold shrink-0 mt-0.5">
                          <UserCheck className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-full bg-emerald-sage px-2.5 py-0.5 text-[11px] font-bold text-emerald-forest">
                              30% Cohort Gap
                            </span>
                            <span className="text-xs font-medium text-emerald-forest/65">
                              Parents Status: Uninsured
                            </span>
                          </div>
                          <h4 className="mt-1.5 text-base font-bold text-emerald-forest">
                            Dedicated Senior Cover for Parents
                          </h4>
                          <p className="mt-1 text-xs sm:text-sm text-emerald-forest/75 leading-relaxed">
                            30% of policyholders have no dedicated senior
                            cover for parents. Separating parents onto a
                            senior-ready plan protects your primary family
                            floater from age-band premium spikes.
                          </p>
                        </div>
                      </div>
                      <input
                        type="checkbox"
                        checked={selectedGaps.parentsCover}
                        onChange={() => {}}
                        aria-label="Include Parents Senior Cover in review"
                        className="h-5 w-5 rounded border-emerald-forest/30 accent-emerald-forest mt-1 shrink-0"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Opt-In Action Panel Right */}
              <div className="lg:col-span-5 rounded-2xl bg-emerald-forest text-ivory p-6 sm:p-7 border border-gold/30 space-y-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                    Zero-Pressure Concierge
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory">
                    Request Guided Review
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-ivory/80 leading-relaxed">
                    Choose how you want Ditto to send your tailored gap memo.
                    Reviews happen strictly inside your selected opt-in
                    channel—capped at ~600 policies/mo to protect advisor
                    quality.
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-ivory/85">
                    Select Opt-In Channel:
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      "In-Portal Async Audit",
                      "WhatsApp Opt-In Thread",
                      "15-Min Scheduled Video Call",
                    ].map((channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => {
                          setPreferredChannel(channel);
                          setReviewRequested(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-xs font-semibold border text-left transition-all ${
                          preferredChannel === channel
                            ? "bg-emerald-muted border-gold text-gold"
                            : "bg-transparent border-ivory/15 text-ivory/80 hover:border-ivory/35"
                        }`}
                      >
                        <span>{channel}</span>
                        {preferredChannel === channel && (
                          <CheckCircle2 className="h-4 w-4 text-gold" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {!reviewRequested ? (
                  <button
                    type="button"
                    disabled={
                      !selectedGaps.superTopUp && !selectedGaps.parentsCover
                    }
                    onClick={() => setReviewRequested(true)}
                    className="w-full rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-emerald-deep hover:bg-[#d7a44b] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Request Guided Review
                  </button>
                ) : (
                  <div className="rounded-xl bg-emerald-muted border border-gold/50 p-4 space-y-2">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-ivory">
                          Guided Review Queued Inside Opt-In Channel
                        </p>
                        <p className="text-xs text-ivory/80 mt-1 leading-relaxed">
                          Your advisor will send a plain-English comparison via{" "}
                          <strong className="text-gold">
                            {preferredChannel}
                          </strong>{" "}
                          covering{" "}
                          {[
                            selectedGaps.superTopUp && "Super Top-Up",
                            selectedGaps.parentsCover && "Parents Senior Cover",
                          ]
                            .filter(Boolean)
                            .join(" & ")}
                          . Zero outbound sales calls.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Tab 2: Smooth Claim -> Opt-In Family Referral */
          <div className="rounded-3xl border border-emerald-forest/15 bg-ivory-card p-5 sm:p-8 lg:p-10 shadow-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Post-Claim Concierge Card Left */}
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-sage px-3.5 py-1 text-xs font-semibold text-emerald-forest">
                  <FileCheck2 className="h-3.5 w-3.5 text-gold-dark" />
                  Post-Claim Concierge Milestone
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-emerald-forest leading-snug">
                  When a claim settles calmly, trust speaks for itself.
                </h3>
                <p className="text-sm text-emerald-forest/75 leading-relaxed">
                  Ditto never gates claim support or pressures families with
                  &ldquo;refer 3 friends&rdquo; popups. Only after a claim is
                  settled cleanly does the concierge unlock an optional,
                  zero-pressure note you can share if someone asks.
                </p>

                {/* Simulated Claim Summary */}
                <div className="rounded-2xl border border-emerald-forest/12 bg-ivory-warm p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-emerald-forest/10 pb-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-forest/60">
                        Claim #DIT-CLM-8942 • Cashless Settled
                      </p>
                      <p className="text-sm font-bold text-emerald-forest">
                        Manipal Hospital • ₹4,82,000 Approved
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-forest text-gold px-3 py-1 text-xs font-semibold">
                      100% Payable Cleared
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-xs">
                    <div>
                      <p className="text-emerald-forest/60">Pre-Auth Time</p>
                      <p className="font-bold text-emerald-forest">2.4 hrs</p>
                    </div>
                    <div>
                      <p className="text-emerald-forest/60">Docs Handled</p>
                      <p className="font-bold text-emerald-forest">
                        Ditto Concierge
                      </p>
                    </div>
                    <div>
                      <p className="text-emerald-forest/60">Post-Claim Spam</p>
                      <p className="font-bold text-emerald-forest">0 calls</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Referral Copy Card Right */}
              <div className="lg:col-span-6 rounded-2xl bg-emerald-forest text-ivory p-6 sm:p-7 border border-gold/30 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-gold">
                    <MessageSquareHeart className="h-5 w-5" />
                    <span className="text-xs font-semibold uppercase tracking-widest">
                      Voluntary Family &amp; Colleague Note
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-ivory/75">
                    <Sparkles className="h-3 w-3 text-gold" />
                    Zero Incentives / Zero Push
                  </span>
                </div>

                <div className="rounded-xl bg-emerald-muted/90 border border-ivory/15 p-4 text-xs sm:text-sm leading-relaxed text-ivory/90 font-normal">
                  &ldquo;{REFERRAL_NOTE}&rdquo;
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCopyNote}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-emerald-deep hover:bg-[#d7a44b] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Calm Referral Note Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Calm Referral Note</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-ivory/70">
                    {copied
                      ? "Ready to paste in WhatsApp or Slack—no tracking spam attached."
                      : "Share only when family or peers ask for advice."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
