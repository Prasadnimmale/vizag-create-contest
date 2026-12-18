import React from 'react';
import {
  Trophy,
  Medal,
  Award,
  Check,
  Sparkles,
  Film,
  Laugh,
  Lightbulb,
  Megaphone,
  Flame,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import { PRIZE_TIERS, SPECIAL_AWARDS } from '../data/campaignData';

const AWARD_ICON_MAP = {
  sparkles: Sparkles,
  film: Film,
  laugh: Laugh,
  lightbulb: Lightbulb,
  megaphone: Megaphone,
  flame: Flame,
  award: Award,
};

export default function PrizesAndAwards() {
  return (
    <>
      {/* SECTION 6: PRIZE STRUCTURE */}
      <section
        id="prizes"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-charcoal)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              align="center"
              eyebrow="Rewards & Recognition"
              title="Official"
              highlight="Prize Structure"
              description="Celebrating excellence across Vizag’s creator community with official cash prizes, trophies, and certified creator recognition."
            />
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PRIZE_TIERS.map((tier, idx) => {
              const isGrand = tier.featured;

              return (
                <ScrollReveal key={tier.id} delay={idx * 85} className="h-full">
                  <div
                    className={`relative h-full flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                      isGrand
                        ? 'border-[var(--gold)] bg-gradient-to-b from-[#2A2416] via-[var(--bg-card)] to-[var(--bg-card)] shadow-[0_20px_50px_rgba(212,175,55,0.16)]'
                        : 'border-[var(--border-dark)] bg-[var(--bg-card)] hover:border-[var(--border-gold)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            isGrand
                              ? 'bg-[var(--gold)] text-[#0B0B0D] shadow-[0_6px_18px_rgba(212,175,55,0.35)]'
                              : 'border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                          }`}
                        >
                          {isGrand ? (
                            <Trophy className="h-5 w-5" />
                          ) : idx < 3 ? (
                            <Medal className="h-5 w-5" />
                          ) : (
                            <Award className="h-5 w-5" />
                          )}
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                            isGrand
                              ? 'bg-[var(--gold)] text-[#0B0B0D]'
                              : 'border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)]'
                          }`}
                        >
                          {tier.badge}
                        </span>
                      </div>

                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        Tier {tier.rank}
                      </span>
                      <h3 className="mt-1 text-2xl font-bold text-[var(--text-ivory)] leading-snug">
                        {tier.title}
                      </h3>

                      <div
                        className={`mt-4 rounded-xl border px-4 py-3.5 ${
                          isGrand
                            ? 'border-[var(--gold)]/70 bg-black/50 shadow-[inset_0_1px_12px_rgba(212,175,55,0.12)]'
                            : 'border-[var(--border-gold)]/45 bg-[var(--bg-charcoal)]'
                        }`}
                      >
                        {tier.prizeAmount ? (
                          <>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                              {tier.prizeSublabel}
                            </p>
                            <p className="mt-1 text-3xl font-bold tracking-tight text-[var(--gold-bright)]">
                              {tier.prizeAmount}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                              Merit Honor
                            </p>
                            <p className="mt-1 text-lg font-bold tracking-tight text-[var(--gold-bright)]">
                              {tier.prizeSublabel}
                            </p>
                          </>
                        )}
                      </div>

                      <ul className="mt-6 space-y-3">
                        {tier.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
                          >
                            <Check className="h-4 w-4 shrink-0 mt-0.5 text-[var(--gold)]" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: SPECIAL AWARDS */}
      <section
        id="special-awards"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-black)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <SectionHeader
                eyebrow="7 Category Honors"
                title="Special"
                highlight="Awards"
                description="Great content comes in many forms. Beyond the main podium, seven dedicated category awards recognize distinct creative strengths."
              />
              <span className="inline-flex items-center self-start lg:self-end rounded-full bg-[var(--gold)] px-4 py-1.5 text-xs font-bold text-[#0B0B0D] shrink-0">
                07 Dedicated Recognition Categories
              </span>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SPECIAL_AWARDS.map((award, idx) => {
              const Icon = AWARD_ICON_MAP[award.icon] || Award;
              const isLastCentered = idx === SPECIAL_AWARDS.length - 1;
              return (
                <ScrollReveal
                  key={award.id}
                  delay={idx * 60}
                  className={isLastCentered ? 'sm:col-span-2 lg:col-span-3' : ''}
                >
                  <div
                    className={`group h-full rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:border-[var(--border-gold)] hover:bg-[var(--bg-card-hover)] ${
                      isLastCentered
                        ? 'lg:flex lg:items-center lg:justify-between lg:gap-8'
                        : ''
                    }`}
                  >
                    <div className={isLastCentered ? 'lg:flex lg:items-center lg:gap-6' : ''}>
                      <div className="flex items-center justify-between lg:justify-start gap-4 mb-4 lg:mb-0">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)] group-hover:bg-[var(--gold)] group-hover:text-[#0B0B0D] transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        {!isLastCentered && (
                          <span className="rounded-full border border-[var(--border-dark)] bg-[var(--bg-charcoal)] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)]">
                            {award.category}
                          </span>
                        )}
                      </div>

                      <div className={!isLastCentered ? 'mt-4' : ''}>
                        {isLastCentered && (
                          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--gold)] mb-1">
                            Spotlight Category • {award.category}
                          </span>
                        )}
                        <h3 className="text-xl font-bold text-[var(--text-ivory)]">
                          {award.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] max-w-2xl">
                          {award.description}
                        </p>
                      </div>
                    </div>

                    {isLastCentered && (
                      <div className="mt-5 lg:mt-0 shrink-0">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-4 py-2 text-xs font-medium text-[var(--gold-bright)]">
                          Open to First-Time &amp; Rising Voices
                        </span>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
