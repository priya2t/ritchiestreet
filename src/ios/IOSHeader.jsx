import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';

const IOSHeader = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = useCartStore((state) =>
    state.cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0)
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="ios-header">

      {/* Top Row */}
      <div className="ios-header-inner">

        {/* Logo */}
        <Link to="/shop" className="ios-header-brand">
          <img
            src="/images/logo.webp"
            alt="RitchieStreet"
            className="ios-header-logo"
          />
        </Link>

        {/* Account */}
        <button
          type="button"
          className="ios-header-icon"
          onClick={() => navigate('/my-account')}
          aria-label="My Account"
        >
          <svg viewBox="0 0 24 24" width="23" height="23"
            fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
          </svg>
        </button>

        {/* Cart */}
        <button
          type="button"
          className="ios-header-icon ios-cart-icon"
          onClick={() => navigate('/cart')}
          aria-label="Shopping Cart"
        >
          <svg viewBox="0 0 24 24" width="25" height="25"
            fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M1 1h3l3.5 14h12L23 6H5" />
          </svg>

          {cartCount > 0 && (
            <span className="ios-cart-badge">{cartCount}</span>
          )}
        </button>

        {/* Menu */}
        <button
          type="button"
          className="ios-header-icon"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <svg viewBox="0 0 24 24" width="23" height="23"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
      </div>

      {/* Full Width Search */}
      <div className="ios-search-row">
        <button
          type="button"
          className="ios-search-field"
          onClick={() => navigate('/search')}
        >
          <span>Search products, brands and categories...</span>
          <span className="ios-search-button">
            <svg viewBox="0 0 24 24" width="21" height="21"
              fill="none" stroke="currentColor" strokeWidth="2"
              strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
          </span>
        </button>
      </div>

      {/* Dropdown Menu */}
    {menuOpen && (
  <div className="ios-menu-dropdown">

    <div className="ios-menu-header">
      <span>MENU</span>

      <button
        type="button"
        className="ios-menu-close"
        onClick={closeMenu}
        aria-label="Close menu"
      >
        ×
      </button>
    </div>

    <Link to="/shop" onClick={closeMenu}>Home</Link>
    <Link to="/ios-categories" onClick={closeMenu}>Categories</Link>
    <Link to="/about" onClick={closeMenu}>About Us</Link>
    <Link to="/book-service" onClick={closeMenu}>Book a Service</Link>
    <Link to="/engineer-login" onClick={closeMenu}>Engineer Login</Link>
    <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
    <Link to="/terms" onClick={closeMenu}>Terms & Conditions</Link>
    <Link to="/privacy-policy" onClick={closeMenu}>Privacy Policy</Link>

  </div>
)}

    </header>
  );
};

export default IOSHeader;