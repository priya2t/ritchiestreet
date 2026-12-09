import React from 'react';
import { FaCheck, FaCog, FaLaptop, FaScrewdriver, FaUserTie, FaWrench } from 'react-icons/fa';

const engineerBenefits = [
  'Receive local customer enquiries',
  'Choose your service locations',
  'Manage enquiries through your dashboard',
];

const DestinationCards = ({ subscriptionAmount, onNavigate }) => (
  <div className="wp-cards">
    {/* Destination 1: Shop */}
    <article className="wp-card wp-card--shop">
      <div className="wp-card-art wp-card-art--shop" aria-hidden="true">
        <img src="/images/laptop1.webp" alt="" className="wp-art-main" />
        <img src="/images/smartphone.webp" alt="" className="wp-art-f1" />
        <img src="/images/printer.webp" alt="" className="wp-art-f2" />
        <img src="/images/pc.webp" alt="" className="wp-art-f3" />
      </div>
      <h2 className="wp-card-title">SHOP TECHNOLOGY</h2>
      <p className="wp-card-desc">
        Discover laptops, desktops, electronics and computer accessories.
      </p>
      <button type="button" className="wp-btn wp-btn--primary" onClick={() => onNavigate('/shop')}>
        EXPLORE PRODUCTS
      </button>
    </article>

    {/* Destination 2: Book a Service */}
    <article className="wp-card wp-card--service">
      <div className="wp-card-art wp-card-art--service" aria-hidden="true">
        <img src="/images/book-service.webp" alt="" className="wp-art-main" />
        <span className="wp-notify">NEW CUSTOMER ENQUIRY!</span>
      </div>
      <h2 className="wp-card-title">NEED TECHNICAL HELP?</h2>
      <p className="wp-card-desc">
        Find local professionals for laptop, desktop, printer, CCTV and networking services.
      </p>
      <button type="button" className="wp-btn wp-btn--primary" onClick={() => onNavigate('/book-service')}>
        BOOK A SERVICE
      </button>
    </article>

    {/* Destination 3: Join Engineer Network */}
    <article className="wp-card wp-card--engineer">
      <div className="wp-card-art wp-card-art--engineer" aria-hidden="true">
        <img src="/images/engineer.png" alt="" className="wp-art-main" />
        <span className="wp-art-chip wp-art-chip--wrench"><FaWrench /></span>
        <span className="wp-art-chip wp-art-chip--screwdriver"><FaScrewdriver /></span>
        <span className="wp-art-chip wp-art-chip--gear"><FaCog /></span>
        <span className="wp-art-chip wp-art-chip--laptop"><FaLaptop /></span>
      </div>
      <h2 className="wp-card-title">ARE YOU A SERVICE ENGINEER?</h2>
      <p className="wp-card-desc">
        Turn your technical skills into business opportunities. Connect with customers
        looking for technology services in your locality.
      </p>
      <ul className="wp-benefits">
        {engineerBenefits.map((b) => (
          <li key={b}><FaCheck /> {b}</li>
        ))}
      </ul>
      {subscriptionAmount != null && (
        <p className="wp-membership">
          Monthly Membership: <strong>₹{Number(subscriptionAmount).toLocaleString('en-IN')}</strong>
        </p>
      )}
      <div className="wp-card-actions">
        <button type="button" className="wp-btn wp-btn--primary" onClick={() => onNavigate('/service-engineer-registration')}>
          REGISTER NOW
        </button>
        <button type="button" className="wp-btn wp-btn--ghost" onClick={() => onNavigate('/engineer-login')}>
          <FaUserTie /> ENGINEER LOGIN
        </button>
      </div>
    </article>
  </div>
);

export default DestinationCards;
