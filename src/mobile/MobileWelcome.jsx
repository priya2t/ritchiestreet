import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaTools, FaUserTie } from 'react-icons/fa';
import Layout from '../api/Layout';
import '../components/WelcomePage.css';

export const APP_WELCOME_KEY = 'rs_app_welcome_seen_v1';
// App-specific destination key - deliberately separate from the website's
// 'rs_welcome_dest' so a choice remembered on the website can never skip
// (or be skipped by) the app welcome screen.
export const APP_DEST_KEY = 'rs_app_welcome_dest_v1';
const DEST_KEY = APP_DEST_KEY;

const MobileWelcome = () => {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);

  // Same remember-my-choice behaviour as the website WelcomePage:
  // a stored destination skips the welcome screen entirely.
  useEffect(() => {
    const dest = localStorage.getItem(DEST_KEY);
    if (dest) {
      localStorage.setItem(APP_WELCOME_KEY, '1');
      navigate(dest, { replace: true });
    }
  }, [navigate]);

  const handleGo = (destination) => {
    localStorage.setItem(APP_WELCOME_KEY, '1');
    if (remember) localStorage.setItem(DEST_KEY, destination);
    navigate(destination);
  };

  return (
    <Layout
      title="RitchieStreet – Shop. Repair. Connect."
      description="Shop electronics, book technical services and connect with service engineers."
    >
      <div
        className="wp-page mobile-welcome"
        style={{
          '--wp-street-bg': `url(${process.env.PUBLIC_URL}/images/street.webp)`
        }}
      >
        <div className="wp-hero wp-hero--compact">
          <div className="wp-logo-glow">
            <img
              src="/images/logo.webp"
              alt="RitchieStreet"
              className="wp-logo wp-logo--small"
            />
          </div>

          <h1 className="wp-tagline wp-tagline--small">
            SHOP. REPAIR. CONNECT.
          </h1>

          <p className="wp-tagline-sub">
            Your Complete Technology Destination.
          </p>
        </div>

        <nav className="wp-actions" aria-label="Choose your destination">
          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--primary"
            onClick={() => handleGo('/shop')}
          >
            <FaShoppingBag />
            <span>EXPLORE PRODUCTS</span>
          </button>

          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--outline"
            onClick={() => handleGo('/book-service')}
          >
            <FaTools />
            <span>BOOK SERVICE</span>
          </button>

          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--dark"
            onClick={() => handleGo('/engineer-login')}
          >
            <FaUserTie />
            <span>ENGINEER LOGIN</span>
          </button>
        </nav>

        <label className="wp-remember">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Remember my choice on this device
        </label>
      </div>
    </Layout>
  );
};

export default MobileWelcome;