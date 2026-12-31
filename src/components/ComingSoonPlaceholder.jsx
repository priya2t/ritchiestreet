import React from 'react';
import { Link } from 'react-router-dom';
import './ComingSoonPlaceholder.css';

const ShelfIllustration = () => (
  <svg
    className="cs-illustration"
    viewBox="0 0 220 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Shelf brackets */}
    <path d="M30 128 L30 112 L44 112 L44 128 Z" fill="#FDBA74" />
    <path d="M176 128 L176 112 L190 112 L190 128 Z" fill="#FDBA74" />
    {/* Shelf plank */}
    <rect x="20" y="126" width="180" height="10" rx="5" fill="#FF6B00" />
    <rect x="20" y="126" width="180" height="4" rx="2" fill="#FF8A3D" />

    {/* Empty box outline */}
    <g>
      <rect x="52" y="86" width="44" height="40" rx="6" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" />
      <path d="M52 100 L74 86 L96 100" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="64" y="108" width="20" height="4" rx="2" fill="#FED7AA" />
    </g>

    {/* Tilted box */}
    <g transform="rotate(-8 150 106)">
      <rect x="128" y="88" width="44" height="38" rx="6" fill="#FFF7ED" stroke="#FDBA74" strokeWidth="2.5" />
      <path d="M128 102 L150 88 L172 102" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="140" y="110" width="20" height="4" rx="2" fill="#FED7AA" />
    </g>

    {/* "Back soon" tag hanging from shelf */}
    <g>
      <line x1="110" y1="136" x2="110" y2="146" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" />
      <rect x="88" y="146" width="44" height="10" rx="5" fill="#1F2937" />
      <text x="110" y="153.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#FDBA74" fontFamily="Arial, sans-serif">BACK SOON</text>
    </g>

    {/* Little sparkles */}
    <path d="M40 60 L43 68 L51 71 L43 74 L40 82 L37 74 L29 71 L37 68 Z" fill="#FDBA74" />
    <path d="M185 52 L187 57 L192 59 L187 61 L185 66 L183 61 L178 59 L183 57 Z" fill="#FDBA74" opacity="0.7" />
    <circle cx="70" cy="40" r="3" fill="#FED7AA" />
    <circle cx="160" cy="34" r="2.5" fill="#FED7AA" />
  </svg>
);

const ComingSoonPlaceholder = () => {
  return (
    <div className="coming-soon-placeholder" role="region" aria-label="This category is empty">
      <div className="coming-soon-placeholder__art">
        <ShelfIllustration />
      </div>
      <h2 className="coming-soon-placeholder__title">
        Oops! Looks like this shelf is taking a break!
      </h2>
      <p className="coming-soon-placeholder__subtitle">
        No products have arrived in this category just yet. Don't worry,
        more exciting products are on the way!
      </p>
      <Link to="/products" className="coming-soon-placeholder__btn">
        Explore Other Products
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </Link>
    </div>
  );
};

export default React.memo(ComingSoonPlaceholder);
