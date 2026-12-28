import React from 'react';
import { ArrowRight, Info, Hash, MapPin, ChevronDown } from 'lucide-react';
import { InstagramIcon } from './BrandLogos';

export default function HeroSection({ onOpenCreatorKit }) {
  return (
    <section
      id="hero"
      className="relative min-h-[86svh] sm:min-h-[92vh] flex items-center pt-24 pb-14 sm:pt-32 sm:pb-24 overflow-hidden bg-[var(--bg-black)]"
    >
      {/* Background: Real Animated Visakhapatnam RK Beach Road Video */}
      <div className="absolute inset-0 z-0">
        <video
          src="/videos/hero-vizag.mp4"
          poster="/images/hero-vizag.jpg"
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className="h-full w-full object-cover object-[78%_center] sm:object-center"
        />
        {/* Subtle left-weighted dark scrim so right-side RK Beach & waves stay crisp and vivid */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(11, 11, 13, 0.62) 0%, rgba(11, 11, 13, 0.28) 52%, rgba(11, 11, 13, 0.08) 100%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          {/* Primary H1 Heading with Cinematic Entrance + Gold Shimmer */}
          <h1 className="text-[34px] sm:text-[50px] md:text-[56px] lg:text-[68px] xl:text-[74px] font-bold uppercase tracking-tight leading-[1.06] text-[var(--text-ivory)] drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] break-words">
            <span className="block animate-hero-line-1">VIZAG</span>
            <span className="block animate-hero-line-2">
              CREATOR'S CONTEST
            </span>
          </h1>

          {/* Subheading / Description */}
          <p className="animate-hero-sub mt-4 sm:mt-6 max-w-2xl text-[15px] sm:text-[17px] md:text-[18px] lg:text-[20px] font-normal leading-relaxed text-[var(--text-ivory)]/90">
            One city. Countless creators. One platform to showcase your creativity,
            promote <span className="font-medium text-[var(--gold-bright)]">My City Coupons</span>,
            and get recognized.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="animate-hero-cta mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="/creator-kit/"
              onClick={(e) => {
                if (onOpenCreatorKit) {
                  e.preventDefault();
                  onOpenCreatorKit();
                }
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--gold)] px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-semibold uppercase tracking-wide text-[#0B0B0D] shadow-[0_12px_30px_rgba(212,175,55,0.34)] hover:bg-[var(--gold-bright)] transition-all hover:-translate-y-0.5"
            >
              REGISTER AS A CONTESTANT
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href="#challenge"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[var(--border-gold)] bg-black/45 backdrop-blur-md px-6 sm:px-7 py-3.5 sm:py-4 text-sm sm:text-base font-semibold uppercase tracking-wide text-[var(--text-ivory)] hover:bg-[var(--gold)] hover:text-[#0B0B0D] transition-all hover:-translate-y-0.5"
            >
              <Info className="h-4 w-4 text-[var(--gold-bright)] group-hover:text-[#0B0B0D]" />
              CONTEST GUIDELINES
            </a>
          </div>

          {/* Bottom Information Cards */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl">
            <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-gold)]/70 bg-black/50 backdrop-blur-md px-4 py-3 sm:py-3.5 min-w-0">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--gold)] text-[#0B0B0D]">
                <Hash className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Official Hashtag
                </p>
                <p className="text-sm font-bold text-[var(--text-ivory)] truncate">#MyCityCouponsVizag</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-gold)]/70 bg-black/50 backdrop-blur-md px-4 py-3 sm:py-3.5 min-w-0">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--gold-soft)] border border-[var(--border-gold)] text-[var(--gold-bright)]">
                <InstagramIcon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Official Instagram
                </p>
                <p className="text-sm font-bold text-[var(--text-ivory)] truncate">@MyCityCoupons</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-xl border border-[var(--border-gold)]/70 bg-black/50 backdrop-blur-md px-4 py-3 sm:py-3.5 min-w-0">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--gold)] text-[#0B0B0D]">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Host City
                </p>
                <p className="text-sm font-bold text-[var(--text-ivory)] truncate">Visakhapatnam, AP</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Cue */}
      <a
        href="#about"
        aria-label="Scroll to About sections"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 text-[var(--gold-bright)]/80 hover:text-[var(--gold-bright)] transition-colors"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.18em]">Explore</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}
