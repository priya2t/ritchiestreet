import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import MobileHeader from './MobileHeader';
import MobileBottomNav from './MobileBottomNav';
import Footer from '../components/Footer';
import BrandAnnouncer from '../components/BrandAnnouncer';
import './mobile-app.css';

const MobileAppShell = ({ children }) => {
  const location = useLocation();
  // Both welcome entries render the splash: '/app-welcome' (app clients)
  // and '/' for website visitors (WelcomePage). Neither shows the
  // footer or bottom navigation.
  const isWelcomePage =
    location.pathname === '/app-welcome' || location.pathname === '/';

  // Scroll to top on every route change (app only - this shell only
  // exists in the mobile-app branch). The app scrolls the window, not
  // an inner container. Hash links (e.g. /contact#product-finder-form)
  // are left alone so anchor navigation keeps working. Same-page state
  // changes (filters, accordions, search) do not retrigger this because
  // the pathname does not change.
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className={`mobile-app-shell${isWelcomePage ? ' mobile-app-shell--welcome' : ''}`}>
      <MobileHeader />

      <main className="mobile-app-content">
        {children}
      </main>

      {!isWelcomePage && <Footer />}

      {!isWelcomePage && <MobileBottomNav />}

      {/* MurasuMan: BrandAnnouncer only renders on its allowed paths.
          '/app-welcome' is not one of them, so the welcome screen passes
          an allowed page override - identical behaviour to the website,
          where the announcer shows on the welcome-adjacent pages. */}
      <BrandAnnouncer page={isWelcomePage ? '/about' : undefined} />
    </div>
  );
};

export default MobileAppShell;
