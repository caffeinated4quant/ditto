"use client";

import {
  Award,
  ShieldCheck,
  GraduationCap,
  PhoneOff,
  Compass,
  MessageCircleHeart,
  HeartHandshake,
} from "lucide-react";

const QUALITY_PILLARS = [
  {
    icon: Award,
    metric: "CSAT ≥ 4.7 / 5",
    title: "Satisfaction-Linked Bonuses",
    desc: "Advisor bonuses are tied directly to customer satisfaction and clarity—never aggressive sales quotas or commission targets.",
  },
  {
    icon: ShieldCheck,
    metric: "13-Month Persistency",
    title: "Built to Stay Active",
    desc: "When families buy only what fits their real gap, policies renew consistently (up to 90% on existing cohorts) without buyer’s remorse.",
  },
  {
    icon: GraduationCap,
    metric: "6-Week Training",
    title: "Rigorous Advisor Academy",
    desc: "Every IRDAI-certified advisor completes 6 weeks of structured policy, underwriting, and empathy training before taking a single live call.",
  },
  {
    icon: PhoneOff,
    metric: "0 Cold Calls",
    title: "Strict Pull-Only Entry",
    desc: "Zero purchased lead lists, zero robocalls, and zero uninvited follow-ups—backed by a <0.3% spam complaint SLA across partners.",
  },
];

const JOURNEY_STEPS = [
  {
    step: "1. You Initiate",
    icon: Compass,
    desc: "Explore Finshots research, run the 15× Cover Gap check, or opt in calmly through an HR/Wealth partner widget.",
  },
  {
    step: "2. Unbiased Consultation",
    icon: MessageCircleHeart,
    desc: "Speak with a salaried advisor at your chosen slot. Walk away with plain-English clarity—even if buying nothing is the right call.",
  },
  {
    step: "3. Lifelong Claims Support",
    icon: HeartHandshake,
    desc: "From hospital pre-authorization to family documentation, our concierge stays with you across every renewal and claim.",
  },
];

export default function AdvisoryStandard() {
  return (
    <section
      id="standard"
      className="scroll-mt-24 bg-ivory py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            <Award className="h-3.5 w-3.5" />
            Advisory Promise &amp; Quality Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-emerald-forest">
            Why our advisors never rush a single conversation.
          </h2>
          <p className="text-sm sm:text-base text-emerald-forest/75 leading-relaxed">
            Trust is an operational discipline. Every consultation is backed by
            salaried incentives, 6-week underwriting mastery, and an absolute
            prohibition on cold outreach.
          </p>
        </div>

        {/* 4 Quality Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {QUALITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.metric}
                className="rounded-3xl border border-emerald-forest/15 bg-ivory-card p-6 shadow-card hover:border-gold/60 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-forest text-gold mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="font-serif text-2xl font-bold text-emerald-forest">
                    {pillar.metric}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-gold-dark">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-emerald-forest/75">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3-Step Customer Journey */}
        <div className="rounded-3xl bg-emerald-forest text-ivory p-6 sm:p-10 border border-gold/30 shadow-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-ivory/15">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                End-to-End Experience
              </span>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ivory">
                The 3-Step Calm Customer Journey
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-ivory/75 max-w-md">
              Built to compound lifelong trust—never short-term policy volume.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNEY_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-2xl bg-emerald-muted/80 border border-ivory/10 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold text-emerald-deep shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h4 className="font-serif text-xl font-bold text-gold">
                      {item.step}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-ivory/85">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
