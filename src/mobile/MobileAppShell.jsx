import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Capacitor } from '@capacitor/core';
import MobileHeader from './MobileHeader';
import MobileBottomNav from './MobileBottomNav';
import Footer from '../components/Footer';
import BrandAnnouncer from '../components/BrandAnnouncer';
import '../styles/mobile-app.css';
import '../styles/desktop.css';

// Installed-app detection: the Android TWA cold-starts on "/?rsapp=1",
// WebAPK launches report an android-app:// referrer with the package
// ID, and Capacitor covers native shells. The result is persisted in
// sessionStorage so in-app SPA navigation keeps the app presentation.
// Normal desktop and mobile browsers never match, so they get the same
// compact design WITHOUT the bottom navigation bar.
export const isAppClient = (() => {
  const params = new URLSearchParams(window.location.search);

  if (params.get('rsapp') === '1' || params.get('iosPreview') === '1') {
    sessionStorage.setItem('rsapp', '1');
    return true;
  }

  if (
    typeof document !== 'undefined' &&
    document.referrer &&
    document.referrer.startsWith(
      'android-app://com.maktechnologyindia.ritchiestreet'
    )
  ) {
    sessionStorage.setItem('rsapp', '1');
    return true;
  }

  if (Capacitor.isNativePlatform()) return true;

  return sessionStorage.getItem('rsapp') === '1';
})();

const MobileAppShell = ({ children }) => {
  const location = useLocation();
  // Bottom nav shows for installed app clients AND narrow (phone)
  // viewports - mobile browsers get it, desktop widths never do.
  const [isNarrow, setIsNarrow] = useState(
    () => window.matchMedia('(max-width: 767px)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsNarrow(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  // Both welcome entries render the splash: '/app-welcome' (app clients)
  // and '/' for first-time visitors. Neither shows the footer or the
  // bottom navigation.
  const isWelcomePage =
    location.pathname === '/app-welcome' || location.pathname === '/';
  const showBottomNav = !isWelcomePage && (isAppClient || isNarrow);

  // Scroll to top on every route change. The app scrolls the window, not
  // an inner container. Hash links (e.g. /contact#product-finder-form)
  // are left alone so anchor navigation keeps working. Same-page state
  // changes (filters, accordions, search) do not retrigger this because
  // the pathname does not change.
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div
      className={
        'mobile-app-shell' +
        (isAppClient ? ' mobile-app-shell--native' : '') +
        (showBottomNav ? ' mobile-app-shell--nav' : '') +
        (isWelcomePage ? ' mobile-app-shell--welcome' : '')
      }
    >
      <MobileHeader />

      <main className="mobile-app-content">
        {children}
      </main>

      {!isWelcomePage && <Footer />}

      {showBottomNav && <MobileBottomNav />}

      {/* MurasuMan: BrandAnnouncer only renders on its allowed paths.
          '/app-welcome' is not one of them, so the welcome screen passes
          an allowed page override - identical behaviour to the website,
          where the announcer shows on the welcome-adjacent pages. */}
      <BrandAnnouncer page={isWelcomePage ? '/about' : undefined} />
    </div>
  );
};

export default MobileAppShell;
