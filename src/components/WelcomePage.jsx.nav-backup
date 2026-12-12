import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Layout from '../api/Layout';
import { getServicePaymentInfo } from '../api/ServiceNetwork';
import DestinationCards from './DestinationCards';
import './WelcomePage.css';

const DEST_KEY = 'rs_welcome_dest';

const tagline = 'SHOP. REPAIR. CONNECT.';

const WelcomePage = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [remember, setRemember] = useState(false);
  const [subscriptionAmount, setSubscriptionAmount] = useState(null);

  // Returning visitors who opted to remember a destination skip everything.
  useEffect(() => {
    if (params.get('welcome')) return;
    const dest = localStorage.getItem(DEST_KEY);
    if (dest) navigate(dest, { replace: true });
  }, [navigate, params]);

  useEffect(() => {
    getServicePaymentInfo()
      .then((data) => {
        if (data && data.success && data.subscription_amount != null) {
          setSubscriptionAmount(data.subscription_amount);
        }
      })
      .catch(() => {});
  }, []);

  const handleGo = (dest) => {
    if (remember) localStorage.setItem(DEST_KEY, dest);
    navigate(dest);
  };

  return (
    <Layout
      title="Ritchie Street – Shop. Repair. Connect."
      description="Shop laptops, desktops and electronics, book local repair services, or join the RitchieStreet service engineer network. Everything technology, one destination."
    >
      <div className="wp-page">
        {/* ---------- DESTINATION CARDS ---------- */}
        <div className="wp-hero wp-hero--compact">
          <div className="wp-logo-glow">
            <img src="/images/logo.webp" alt="Ritchie Street" className="wp-logo wp-logo--small" />
          </div>
          <h1 className="wp-tagline wp-tagline--small" aria-label={tagline}>
            {tagline}
          </h1>
          <p className="wp-tagline-sub">Everything Technology. One Destination.</p>
        </div>
        <DestinationCards subscriptionAmount={subscriptionAmount} onNavigate={handleGo} />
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
