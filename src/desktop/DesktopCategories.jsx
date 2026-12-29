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

const DesktopCategories = () => {
  return (
    <Layout
      title="Categories | Ritchie Street"
      description="Browse Ritchie Street product categories - laptops, gaming, desktops, tablets, CCTV and more."
    >
      <div className="rsd-categories-page">
        <div className="rsd-page-heading">
          <h1>Shop by Category</h1>
          <p>Find the right technology for your needs.</p>
        </div>

        <div className="rsd-category-grid rsd-category-grid--page">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="rsd-category-card"
            >
              <div className="rsd-category-image">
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
      </div>
    </Layout>
  );
};

export default DesktopCategories;
