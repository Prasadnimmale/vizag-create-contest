import React, { useState } from 'react';
import {
  ChevronDown,
  ArrowRight,
  Trophy,
  Hash,
  Mail,
  MapPin,
  ArrowUp,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';
import { AkuveeraLogo, MyCityCouponsLogo, InstagramIcon } from './BrandLogos';
import { FAQ_ITEMS, NAV_LINKS } from '../data/campaignData';

export default function FaqAndFooter({ onOpenCreatorKit }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      {/* SECTION 10: FAQ */}
      <section
        id="faq"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-charcoal)] border-t border-[var(--border-dark)]"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeader
              align="center"
              eyebrow="Creator Helpdesk"
              title="Frequently Asked"
              highlight="Questions"
              description="Clear answers on eligibility, brand guidelines, judging priorities, and the upcoming campaign rollout."
            />
          </ScrollReveal>

          <div className="mt-12 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <ScrollReveal key={item.question} delay={idx * 45}>
                  <div
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'border-[var(--border-gold)] bg-[var(--bg-card)]'
                        : 'border-[var(--border-dark)] bg-[var(--bg-card)]/70 hover:border-[var(--border-gold)]/50'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-[var(--text-ivory)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[var(--gold-bright)]' : ''
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11: FINAL CTA */}
      <section
        id="join"
        className="relative py-14 sm:py-20 lg:py-28 bg-[var(--bg-black)] border-t border-[var(--border-dark)]"
      >
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div
              className="rounded-2xl sm:rounded-3xl border border-[var(--border-gold)] p-6 sm:p-12 lg:p-16 text-center shadow-[0_24px_70px_rgba(0,0,0,0.65)]"
              style={{
                background:
                  'linear-gradient(135deg, #161511 0%, #231E12 52%, #141418 100%)',
              }}
            >
              <span className="inline-flex items-center rounded-full bg-[var(--gold)] px-3.5 sm:px-4 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0D]">
                VIZAG CREATOR CONTEST • PHASE 1 PREVIEW
              </span>

              <h2 className="mt-5 sm:mt-6 text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-ivory)] leading-[1.15]">
                Ready to Put Visakhapatnam{' '}
                <span className="text-[var(--gold-bright)]">in the Frame?</span>
              </h2>

              <p className="mt-4 sm:mt-5 mx-auto max-w-2xl text-sm sm:text-lg leading-relaxed text-[var(--text-muted)]">
                Start storyboarding your concept for{' '}
                <strong className="font-bold text-[var(--text-ivory)]">My City Coupons</strong>.
                Official creator registration opens in Phase 2 — stay tuned to{' '}
                <span className="font-bold text-[var(--gold-bright)]">@MyCityCoupons</span>{' '}
                for launch dates.
              </p>

              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                <a
                  href="/creator-kit"
                  onClick={(e) => {
                    if (onOpenCreatorKit) {
                      e.preventDefault();
                      onOpenCreatorKit();
                    }
                  }}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--gold)] px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-bold text-[#0B0B0D] shadow-[0_12px_30px_rgba(212,175,55,0.3)] hover:bg-[var(--gold-bright)] transition-all hover:-translate-y-0.5"
                >
                  Open Creator Kit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#prizes"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-gold)] bg-black/40 px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-medium text-[var(--text-ivory)] hover:bg-[var(--gold)] hover:text-[#0B0B0D] transition-all hover:-translate-y-0.5"
                >
                  <Trophy className="h-4 w-4 text-[var(--gold-bright)]" />
                  View Prize Tiers
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Hash className="h-3.5 w-3.5 text-[var(--gold)]" />
                  #MyCityCouponsVizag
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <InstagramIcon className="h-3.5 w-3.5 text-[var(--gold)]" />
                  @MyCityCoupons
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 12: LUXURY BLACK & GOLD FOOTER */}
      <footer id="contact" className="bg-[#070709] border-t border-[var(--border-gold)]/40 text-[var(--text-ivory)] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[var(--border-dark)]">
            {/* Primary Brand Column: My City Coupons */}
            <div className="lg:col-span-5 space-y-5 min-w-0">
              <div className="inline-flex max-w-full items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-4 py-2.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)]">
                <MyCityCouponsLogo className="h-9 sm:h-10 lg:h-11" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-muted)] max-w-md">
                The <strong className="text-[var(--text-ivory)]">Vizag Creator Contest</strong>{' '}
                is a city-level creative campaign spotlighting Visakhapatnam’s digital
                storytellers and promoting{' '}
                <strong className="text-[var(--gold-bright)]">My City Coupons</strong>.
              </p>

              <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[var(--gold)] shrink-0" />
                  <span>Visakhapatnam, Andhra Pradesh, India</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 text-[var(--gold)] shrink-0" />
                  <span>Instagram: @MyCityCoupons</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Hash className="h-4 w-4 text-[var(--gold)] shrink-0" />
                  <span>Campaign Tag: #MyCityCouponsVizag</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[var(--gold)] shrink-0" />
                  <span>Official Campaign Email: To Be Announced (Phase 2)</span>
                </li>
              </ul>
            </div>

            {/* Quick Navigation Column */}
            <div className="lg:col-span-3 min-w-0">
              <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
                Campaign Sections
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#special-awards"
                    className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors"
                  >
                    Special Awards
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--gold-bright)] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Technology Partner Column: Akuveera Technologies */}
            <div className="md:col-span-2 lg:col-span-4 lg:border-l lg:border-[var(--border-dark)] lg:pl-8 pt-6 md:pt-8 lg:pt-0 border-t border-[var(--border-dark)] lg:border-t-0 min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--gold)]">
                Technology Partner
              </p>
              <div className="mt-4 inline-flex max-w-full items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-4 py-2.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)]">
                <AkuveeraLogo className="h-7 sm:h-8" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] max-w-sm">
                Platform engineering, campaign architecture, and digital ecosystem
                operations powered by{' '}
                <span className="font-medium text-[var(--text-ivory)]">
                  Akuveera Technologies Pvt Ltd
                </span>
                .
              </p>
              <p className="mt-4 inline-block rounded-md border border-[var(--border-gold)] bg-[var(--gold-soft)] px-3 py-1.5 text-xs font-medium text-[var(--gold-bright)]">
                Phase 1 Static Prototype
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
            <p>
              © {new Date().getFullYear()} My City Coupons — Vizag Creator Contest.
              Technology Partner: Akuveera Technologies Pvt Ltd.
            </p>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--gold-bright)] hover:text-white transition-colors"
            >
              Back to Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
