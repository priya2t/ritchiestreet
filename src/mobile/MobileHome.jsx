import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/woocommerce';
import MobileProductGrid from './MobileProductGrid';
import MobileBannerCarousel from './MobileBannerCarousel';
import { FaArrowRight } from 'react-icons/fa';

const categories = [
  { name: 'Laptop', image: '/mobile-images/laptop.webp', slug: 'laptops' },
  { name: 'Gaming', image: '/mobile-images/gaming.webp', slug: 'gamings' },
  { name: 'Desktop', image: '/mobile-images/desktop.webp', slug: 'desktops' },
  { name: 'iPad', image: '/mobile-images/ipad.webp', slug: 'ipads-tablets' },
  { name: 'CCTV', image: '/mobile-images/cctv-1.webp', slug: 'cctvs' },
  { name: 'Other', image: '/mobile-images/other.webp', slug: 'others' }
];

const collections = [
  { name: 'Refurbished Products', image: '/images/refurbished.webp', slug: 'refurbished' },
  { name: 'Used Products', image: '/images/used.webp', slug: 'used' },
  { name: 'Rental Products', image: '/images/rental.webp', slug: 'rental' }
];

const MobileHome = ({ onPriceCompare }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        // Prefer products marked "featured" in WooCommerce (max 8).
        // Fall back to the latest 8 only if none are designated featured.
        let data = await getProducts({ featured: true, per_page: 8 });
        if (!data || data.length === 0) {
          data = await getProducts({ per_page: 8 });
        }
        if (active) setProducts((data || []).slice(0, 8));
      } catch (err) {
        if (active) setError('Unable to load products. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mobile-home">

      {/* Banner Carousel (4 banners, one at a time) */}
      <MobileBannerCarousel />

      {/* Categories */}
      <section className="mobile-home-section">
        <div className="mobile-section-heading">
          <h2>Shop by Category</h2>
          <Link to="/ios-categories">View All <FaArrowRight /></Link>
        </div>

        <div className="mobile-category-grid">
          {categories.map((category) => (
            <Link
              to={`/category/${category.slug}`}
              className="mobile-category-card"
              key={category.slug}
            >
              <div className="mobile-category-image">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mobile-home-section">
        <div className="mobile-section-heading">
          <h2>Featured Products</h2>
          <Link to="/products">View All <FaArrowRight /></Link>
        </div>

        {loading ? (
          <p className="mobile-loading">Loading products...</p>
        ) : error ? (
          <p className="mobile-error">{error}</p>
        ) : (
          <MobileProductGrid
            products={products}
            onPriceCompare={onPriceCompare}
          />
        )}
      </section>

      {/* Product Collections */}
      <section className="mobile-home-section">
        <div className="mobile-section-heading">
          <h2>Explore More</h2>
        </div>

        <div className="mobile-collection-list">
          {collections.map((item) => (
            <Link
              to={`/category/${item.slug}`}
              className="mobile-collection-card"
              key={item.slug}
            >
              <img src={item.image} alt={item.name} loading="lazy" />
              <span>{item.name}</span>
              <FaArrowRight />
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
};

export default MobileHome;