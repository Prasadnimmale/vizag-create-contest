import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSections from './components/AboutSections';
import ChallengeSections from './components/ChallengeSections';
import PrizesAndAwards from './components/PrizesAndAwards';
import GalleryAndKit from './components/GalleryAndKit';
import FaqAndFooter from './components/FaqAndFooter';
import CreatorKitPage from './components/CreatorKitPage';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((toPath, hash = '') => {
    const targetUrl = hash ? `${toPath}${hash}` : toPath;
    window.history.pushState({}, '', targetUrl);
    setPathname(toPath);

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
            <FaqAndFooter onOpenCreatorKit={() => navigate('/creator-kit')} />
          </>
        )}
      </main>
    </div>
  );
}
