import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';

const IOSBottomNav = () => {
  const cartCount = useCartStore((state) =>
    state.cart.reduce((total, item) => total + (Number(item.quantity) || 0), 0)
  );

  const tabs = [
    {
      label: 'Home',
      path: '/shop',
      icon: (
        <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />
      )
    },
    {
      label: 'Categories',
      path: '/ios-categories',
      icon: (
        <>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </>
      )
    },
    {
      label: 'Search',
      path: '/search',
      icon: (
        <>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </>
      )
    },
    {
      label: 'Cart',
      path: '/cart',
      icon: (
        <>
          <path d="M3 3h2l2.4 12h11.8l2-8H6" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </>
      ),
      badge: cartCount
    },
    {
      label: 'Account',
      path: '/my-account',
      icon: (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </>
      )
    }
  ];

  return (
    <nav className="ios-bottom-nav" aria-label="Main navigation">
      {tabs.map((tab) => (
        <NavLink
          key={tab.label}
          to={tab.path}
          className={({ isActive }) =>
            `ios-nav-item ${isActive ? 'active' : ''}`
          }
          end={tab.path === '/shop'}
        >
          <span className="ios-nav-icon">
            <svg
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {tab.icon}
            </svg>

            {tab.badge > 0 && (
              <span className="ios-cart-badge">
                {tab.badge > 99 ? '99+' : tab.badge}
              </span>
            )}
          </span>

          <span className="ios-nav-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default IOSBottomNav;