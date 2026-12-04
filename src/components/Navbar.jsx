import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MyCityCouponsLogo, AkuveeraLogo } from './BrandLogos';
import { NAV_LINKS } from '../data/campaignData';

export default function Navbar({ isCreatorKitPage = false, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionLink = (e, href) => {
    if (isCreatorKitPage && onNavigate) {
      e.preventDefault();
      setMobileOpen(false);
      onNavigate('/', href);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 bg-[#0B0B0D]/92 backdrop-blur-md transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border-gold)] shadow-[0_8px_28px_rgba(0,0,0,0.6)]'
            : 'border-b border-[var(--border-dark)]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-3 sm:gap-4 lg:gap-6">
            {/* LEFT: Primary Brand Logo — Original My City Coupons */}
            <a
              href="#hero"
              onClick={(e) => handleSectionLink(e, '#hero')}
              className="inline-flex shrink-0 items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-2.5 sm:px-3 py-1 sm:py-1.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
              aria-label="My City Coupons — Vizag Creator Contest Home"
            >
              <MyCityCouponsLogo eager className="h-7 sm:h-9 lg:h-10 max-w-[130px] sm:max-w-none" />
            </a>

            {/* CENTER: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleSectionLink(e, item.href)}
                  className="whitespace-nowrap text-[15px] font-medium text-[var(--text-ivory)]/90 hover:text-[var(--gold-bright)] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[var(--gold)] after:transition-all hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* RIGHT: Official Akuveera Technologies Logo + Mobile Toggle */}
            <div className="flex shrink-0 items-center gap-3">
              <a
                href="#about"
                onClick={(e) => handleSectionLink(e, '#about')}
                className="hidden md:inline-flex shrink-0 items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-3 py-1.5 shadow-[0_4px_16px_rgba(212,175,55,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                aria-label="Akuveera Technologies Pvt Ltd — Technology Partner"
              >
                <AkuveeraLogo
                  eager
                  className="h-7 lg:h-8 xl:h-9 max-w-[155px] lg:max-w-[180px] xl:max-w-[205px]"
                />
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[var(--border-dark)] bg-[var(--bg-card)] p-2.5 text-[var(--text-ivory)] hover:border-[var(--gold)] hover:text-[var(--gold-bright)] transition-colors cursor-pointer"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer (rendered outside <header> so backdrop-blur never clips fixed height) */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 z-40 bg-[#0B0B0D] border-t border-[var(--border-dark)] transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-3'
        }`}
      >
        <div className="flex flex-col justify-between h-full px-6 py-8 overflow-y-auto">
          <div>
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleSectionLink(e, item.href)}
                  className="flex items-center justify-between rounded-xl border border-transparent bg-[var(--bg-card)]/60 px-4 py-4 text-lg font-semibold text-[var(--text-ivory)] hover:border-[var(--border-gold)] hover:bg-[var(--bg-card)] hover:text-[var(--gold-bright)] transition-colors"
                >
                  {item.label}
                  <ArrowUpRight className="h-5 w-5 text-[var(--gold)]" />
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 mt-8 border-t border-[var(--border-dark)] space-y-5">
            <div className="flex flex-col items-start gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--gold)]">
                Technology Partner
              </span>
              <div className="inline-flex items-center rounded-lg border border-[var(--gold)]/60 bg-gradient-to-r from-[#F7EED6] to-[#EFE0B5] px-3 py-2 shadow-[0_4px_14px_rgba(212,175,55,0.16)]">
                <AkuveeraLogo className="h-7 max-w-[165px]" />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="text-[var(--gold-bright)]">#MyCityCouponsVizag</span>
              <span className="text-[var(--text-muted)]">@MyCityCoupons</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
