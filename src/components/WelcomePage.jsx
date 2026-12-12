import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FaShoppingBag, FaTools, FaUserTie } from 'react-icons/fa';
import Layout from '../api/Layout';
import './WelcomePage.css';

const DEST_KEY = 'rs_welcome_dest';

const tagline = 'SHOP. REPAIR. CONNECT.';

const WelcomePage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [remember, setRemember] = useState(false);

  // Returning visitors who opted to remember a destination skip everything.
  useEffect(() => {
    if (params.get('welcome')) return;
    const dest = localStorage.getItem(DEST_KEY);
    if (dest) navigate(dest, { replace: true });
  }, [navigate, params]);

  const handleGo = (dest) => {
    if (remember) localStorage.setItem(DEST_KEY, dest);
    navigate(dest);
  };

  return (
    <Layout
      title="Ritchie Street – Shop. Repair. Connect."
      description="Shop laptops, desktops and electronics, book local repair services, or join the RitchieStreet service engineer network. Everything technology, one destination."
    >
      <div className="wp-page" style={{ '--wp-street-bg': `url(${process.env.PUBLIC_URL}/images/street.webp)` }}>
        <div className="wp-hero wp-hero--compact">
          <div className="wp-logo-glow">
            <img src="/images/logo.webp" alt="Ritchie Street" className="wp-logo wp-logo--small" />
          </div>
          <h1 className="wp-tagline wp-tagline--small" aria-label={tagline}>
            {tagline}
          </h1>
          <p className="wp-tagline-sub">Your Complete Technology Destination.</p>
        </div>

        <nav className="wp-actions" aria-label="Choose your destination">
          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--primary"
            onClick={() => handleGo('/shop')}
          >
            <FaShoppingBag aria-hidden="true" />
            <span>EXPLORE PRODUCTS</span>
          </button>
          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--outline"
            onClick={() => handleGo('/book-service')}
          >
            <FaTools aria-hidden="true" />
            <span>BOOK SERVICE</span>
          </button>
          <button
            type="button"
            className="wp-nav-btn wp-nav-btn--dark"
            onClick={() => handleGo('/engineer-login')}
          >
            <FaUserTie aria-hidden="true" />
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

export default WelcomePage;
