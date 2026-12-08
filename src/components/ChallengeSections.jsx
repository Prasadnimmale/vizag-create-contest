import React from 'react';
import { Clapperboard, Compass, Star, ShieldCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import { CHALLENGE_PILLARS, PARTICIPATION_STEPS } from '../data/campaignData';

const PILLAR_ICONS = [Compass, Clapperboard, ShieldCheck, Star];

export default function ChallengeSections() {
  return (
    <>
      {/* SECTION 4: ABOUT THE VIZAG CREATOR CONTEST */}
      <section
        id="challenge"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-charcoal)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <SectionHeader
                eyebrow="The Contest"
                title="About the"
                highlight="Vizag Creator Contest"
                description="A city-wide digital storytelling competition celebrating Visakhapatnam’s creative pulse — challenging creators to craft compelling short-form content around My City Coupons."
              />

              <div className="shrink-0 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-card)] px-5 py-4">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
                  Contest Edition
                </p>
                <p className="mt-1 text-lg font-bold text-[var(--text-ivory)]">
                  Visakhapatnam <span className="text-[var(--gold-bright)]">Chapter 01</span>
                </p>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CHALLENGE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <ScrollReveal key={pillar.title} delay={idx * 80}>
                  <div className="group h-full flex flex-col justify-between rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-gold)] hover:bg-[var(--bg-card-hover)]">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)] group-hover:bg-[var(--gold)] group-hover:text-[#0B0B0D] transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-bold text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                      </div>

                      <span className="inline-block rounded-md border border-[var(--border-gold)]/70 bg-[var(--gold-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--gold-bright)] mb-2.5">
                        {pillar.tag}
                      </span>
                      <h3 className="text-xl font-bold text-[var(--text-ivory)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW TO PARTICIPATE */}
      <section
        id="participate"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-black)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              align="center"
              eyebrow="Participation Roadmap"
              title="How to"
              highlight="Participate"
              description="Five straightforward steps from concept to city-wide recognition. Prepare your story now ahead of the official launch announcement."
            />
          </ScrollReveal>

          <div className="mt-16 relative">
            <div
              className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-[var(--border-dark)] via-[var(--gold)]/60 to-[var(--border-dark)]"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
              {PARTICIPATION_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 80}>
                  <div className="relative h-full rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-5 sm:p-6 transition-all duration-300 hover:border-[var(--border-gold)] hover:-translate-y-1">
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--gold)] text-sm font-bold text-[#0B0B0D] shadow-[0_6px_20px_rgba(212,175,55,0.28)]">
                        {item.step}
                      </div>
                      <span className="rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--gold-bright)]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-ivory)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
