import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../api/Layout';

const categories = [
  { name: 'Laptop', image: '/mobile-images/laptop.webp', slug: 'laptops' },
  { name: 'Gaming', image: '/mobile-images/gaming.webp', slug: 'gamings' },
  { name: 'Desktop', image: '/mobile-images/desktop.webp', slug: 'desktops' },
  { name: 'iPad & Tablets', image: '/mobile-images/ipad.webp', slug: 'ipads-tablets' },
  { name: 'CCTV', image: '/mobile-images/cctv-1.webp', slug: 'cctvs' },
  { name: 'Other Products', image: '/mobile-images/other.webp', slug: 'others' }
];

const MobileCategories = () => {
  return (
    <Layout
      title="Categories | Ritchie Street"
      description="Browse Ritchie Street product categories - laptops, gaming, desktops, tablets, CCTV and more."
    >
      <div className="mobile-home mobile-categories-page">
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Shop by Category</h2>
          </div>
          <p className="mobile-categories-sub">
            Find the right technology for your needs.
          </p>

          <div className="mobile-category-grid">
            {categories.map((category) => (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="mobile-category-card"
              >
                <div className="mobile-category-image">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                  />
                </div>
                <span>{category.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default MobileCategories;
