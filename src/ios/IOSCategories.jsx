import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Laptop', image: '/images/laptop.webp', slug: 'laptops' },
  { name: 'Gaming', image: '/images/gaming.webp', slug: 'gamings' },
  { name: 'Desktop', image: '/images/desktop.webp', slug: 'desktops' },
  { name: 'iPad & Tablets', image: '/images/ipad.webp', slug: 'ipads-tablets' },
  { name: 'CCTV', image: '/images/cctv-1.webp', slug: 'cctvs' },
  { name: 'Other Products', image: '/images/other.webp', slug: 'others' }
];

const IOSCategories = () => {
  return (
    <main className="ios-categories-page">
      <div className="ios-page-heading">
        <span className="ios-page-eyebrow">EXPLORE RITCHIESTREET</span>
        <h1>Shop by Category</h1>
        <p>Find the right technology for your needs.</p>
      </div>

      <div className="ios-category-grid">
        {categories.map((category) => (
          <Link
            key={category.slug}
            to={`/category/${category.slug}`}
            className="ios-category-card"
          >
            <div className="ios-category-image">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
              />
            </div>

            <div className="ios-category-info">
              <h2>{category.name}</h2>
              <span aria-hidden="true">→</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};

export default IOSCategories;