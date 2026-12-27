import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';

const MobileBottomNav = () => {
  const cartCount = useCartStore((state) =>
    state.cart.reduce(
      (total, item) => total + (Number(item.quantity) || 0),
      0
    )
  );

  const tabs = [
    { label: 'Home', path: '/shop', icon: '⌂' },
    { label: 'Categories', path: '/ios-categories', icon: '▦' },
    { label: 'Cart', path: '/cart', icon: '🛒' },
    { label: 'Account', path: '/my-account', icon: '♙' }
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Main navigation">
      {tabs.map((tab) => (
        <NavLink
          key={tab.label}
          to={tab.path}
          end={tab.path === '/shop'}
          className={({ isActive }) =>
            `mobile-nav-item ${isActive ? 'active' : ''}`
          }
        >
          <span className="mobile-nav-icon">
            {tab.icon}

            {tab.label === 'Cart' && cartCount > 0 && (
              <span className="mobile-cart-badge">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </span>

          <span className="mobile-nav-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default MobileBottomNav;