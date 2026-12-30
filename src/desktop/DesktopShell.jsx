import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BrandAnnouncer from '../components/BrandAnnouncer';
import '../styles/desktop.css';

// Desktop website shell: professional full-width layout for laptop
// and monitor browsers. Uses the same orange/white visual identity
// as the app design but with desktop navigation, grids and spacing.
// Rendered only for non-app clients on viewports >= 768px.
const DesktopShell = ({ children }) => {
  const location = useLocation();
  const isWelcomePage = location.pathname === '/';

  // Scroll to top on route change; hash links left alone.
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="rs-desktop">
      <Header />

      <main className="rs-desktop-main">
        {children}
      </main>

      {!isWelcomePage && <Footer />}

      <BrandAnnouncer page={isWelcomePage ? '/about' : undefined} />
    </div>
  );
};

export default DesktopShell;
