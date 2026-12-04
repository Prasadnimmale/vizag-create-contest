import React from 'react';
import { Building2, Layers, Sparkles, Tag, Store, Users, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import { AkuveeraLogo, MyCityCouponsLogo } from './BrandLogos';
import { AKUVEERA_PILLARS, MCC_HIGHLIGHTS } from '../data/campaignData';

const AKUVEERA_ICONS = [Building2, Layers, Users];
const MCC_ICONS = [Tag, Store, Sparkles];

export default function AboutSections() {
  return (
    <>
      {/* SECTION 2: ABOUT AKUVEERA TECHNOLOGIES */}
      <section
        id="about"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-charcoal)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <ScrollReveal className="lg:col-span-5">
              <SectionHeader
                eyebrow="Official Technology Partner"
                title="About"
                highlight="Akuveera Technologies"
                description="AKUVEERA TECHNOLOGIES PVT. LTD. is a technology-driven organization focused on building scalable digital products and city-level consumer ecosystems that connect communities, local commerce, and emerging talent."
              />

              <div className="mt-10 pt-8 border-t border-[var(--border-dark)]">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="inline-flex items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-4 py-2.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)]">
                    <AkuveeraLogo className="h-8 sm:h-9" />
                  </div>
                  <span className="rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3.5 py-1 text-xs font-medium text-[var(--gold-bright)]">
                    Technology Partner
                  </span>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
                  As the presenting technology company behind the Vizag Creator Contest,
                  Akuveera Technologies ensures transparent governance, structured creator
                  evaluation, and a reliable platform worthy of Visakhapatnam’s creative
                  community.
                </p>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-5">
              {AKUVEERA_PILLARS.map((pillar, idx) => {
                const Icon = AKUVEERA_ICONS[idx];
                return (
                  <ScrollReveal key={pillar.title} delay={idx * 90}>
                    <div className="group rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-6 sm:p-7 transition-all duration-300 hover:border-[var(--border-gold)] hover:bg-[var(--bg-card-hover)]">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[var(--gold-soft)] text-[var(--gold-bright)] group-hover:bg-[var(--gold)] group-hover:text-[#0B0B0D] transition-colors">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--gold)]">
                            {pillar.label}
                          </span>
                          <h3 className="mt-1 text-xl font-bold text-[var(--text-ivory)]">
                            {pillar.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT MY CITY COUPONS */}
      <section
        id="my-city-coupons"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-black)] border-t border-[var(--border-dark)] overflow-hidden"
      >
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <ScrollReveal className="lg:col-span-6">
              <SectionHeader
                eyebrow="Primary Campaign Brand"
                title="Meet"
                highlight="My City Coupons"
                description="My City Coupons is a local discovery and savings brand designed to make exploring Visakhapatnam more rewarding — connecting everyday shoppers, food lovers, and families with curated offers from neighborhood businesses."
              />

              <div className="mt-7 flex flex-wrap gap-2.5">
                {['Dining & Cafes', 'Lifestyle & Retail', 'Local Experiences', 'Smart Savings'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-dark)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-ivory)]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--gold)]" />
                      {tag}
                    </span>
                  )
                )}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={110} className="lg:col-span-6">
              <div className="rounded-2xl border border-[var(--border-gold)] bg-gradient-to-br from-[var(--bg-card)] via-[var(--bg-charcoal)] to-[var(--bg-card)] p-7 sm:p-9 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--border-dark)]">
                  <div className="inline-flex items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-4 py-2.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)]">
                    <MyCityCouponsLogo className="h-9 sm:h-10" />
                  </div>
                  <span className="rounded-full bg-[var(--gold)] px-3.5 py-1 text-xs font-bold text-[#0B0B0D]">
                    Campaign Brand
                  </span>
                </div>

                <p className="mt-6 text-base sm:text-lg font-medium leading-relaxed text-[var(--text-ivory)]">
                  “Creators bring local brands to life in ways traditional ads never can.
                  Through the Vizag Creator Contest, My City Coupons invites the city’s
                  boldest voices to turn everyday savings into unforgettable stories.”
                </p>

                <div className="mt-6 pt-5 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-3 text-xs font-medium text-[var(--text-muted)]">
                  <span>Campaign Focus: Brand Awareness &amp; Local Discovery</span>
                  <span className="text-[var(--gold-bright)] font-bold">@MyCityCoupons</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {MCC_HIGHLIGHTS.map((item, idx) => {
              const Icon = MCC_ICONS[idx];
              return (
                <ScrollReveal key={item.title} delay={idx * 90}>
                  <div className="h-full rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-card)] p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-gold)]">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--gold)] text-[#0B0B0D]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-1 text-xs font-medium text-[var(--gold-bright)]">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-ivory)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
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
