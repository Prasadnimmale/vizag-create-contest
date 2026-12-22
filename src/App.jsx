import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSections from './components/AboutSections';
import ChallengeSections from './components/ChallengeSections';
import PrizesAndAwards from './components/PrizesAndAwards';
import GalleryAndKit from './components/GalleryAndKit';
import FaqAndFooter, { Footer } from './components/FaqAndFooter';
import CreatorKitPage from './components/CreatorKitPage';

function normalizePath(path) {
  if (!path) return '/';
  const clean = path.split('?')[0].split('#')[0];
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

export default function App({ initialPath = '/' }) {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined'
      ? normalizePath(window.location.pathname)
      : normalizePath(initialPath)
  );

  useEffect(() => {
    const onPopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((toPath, hash = '') => {
    const normalized = normalizePath(toPath);
    const targetUrl = hash ? `${normalized}${hash}` : normalized;
    window.history.pushState({}, '', targetUrl);
    setPathname(normalized);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const isCreatorKitPage = pathname === '/creator-kit';

  return (
    <div className="min-h-screen bg-[var(--bg-black)] text-[var(--text-ivory)]">
      <Navbar isCreatorKitPage={isCreatorKitPage} onNavigate={navigate} />
      <main>
        {isCreatorKitPage ? (
          <CreatorKitPage onBackHome={() => navigate('/')} />
        ) : (
          <>
            <HeroSection onOpenCreatorKit={() => navigate('/creator-kit')} />
            <AboutSections />
            <ChallengeSections onOpenCreatorKit={() => navigate('/creator-kit')} />
            <PrizesAndAwards />
            <GalleryAndKit />
            <FaqAndFooter
              onOpenCreatorKit={() => navigate('/creator-kit')}
              includeFooter={false}
            />
          </>
        )}
      </main>
      {!isCreatorKitPage && <Footer />}
    </div>
  );
}
