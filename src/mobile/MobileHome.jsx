import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/woocommerce';
import Layout from '../api/Layout';
import MobileProductGrid from './MobileProductGrid';
import MobileBannerCarousel from './MobileBannerCarousel';
import {
  FaArrowRight,
  FaShippingFast,
  FaUndo,
  FaMoneyBillWave,
  FaHeadset,
  FaAward,
  FaTruck,
  FaTools,
  FaLock
} from 'react-icons/fa';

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

const brands = [
  { name: 'Acer', img: '/images/acer.webp' },
  { name: 'HP', img: '/images/hp.webp' },
  { name: 'Dell', img: '/images/dell.webp' },
  { name: 'Lenovo', img: '/images/lenova.webp' },
  { name: 'Logitech', img: '/images/logi.webp' },
  { name: 'Samsung', img: '/images/samsung.webp' },
  { name: 'Asus', img: '/images/asus.webp' },
  { name: 'Zebronics', img: '/images/zebronics.webp' }
];

const whyChooseData = [
  { icon: FaShippingFast, title: 'Free Shipping', desc: 'Fast & reliable delivery on all orders above Rs 1000.' },
  { icon: FaUndo, title: 'Easy Replacements', desc: 'Hassle-free replacements within 7 days.' },
  { icon: FaMoneyBillWave, title: 'Cash On Delivery', desc: 'Multiple safe payment options.' },
  { icon: FaHeadset, title: '24/7 Support', desc: 'Expert assistance whenever you need help.' }
];

const whyBuyData = [
  { icon: FaAward, title: 'Genuine Products', desc: '100% authentic products from authorized dealers.' },
  { icon: FaTruck, title: 'Fast Delivery', desc: 'Quick delivery across Chennai and nearby locations.' },
  { icon: FaTools, title: 'Expert Support', desc: 'Professional technical guidance before and after purchase.' },
  { icon: FaLock, title: 'Secure Shopping', desc: 'Trusted checkout with encrypted payment protection.' }
];

const MobileHome = ({ onPriceCompare }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Trusted Brands auto-scroll: the strip natively scrolls (swipe works),
  // and a rAF loop advances scrollLeft through two identical copies of
  // the logo list for a seamless right-to-left marquee. Interaction
  // (touch, mouse hover) pauses it; it resumes shortly after.
  const brandStripRef = useRef(null);
  const brandPausedRef = useRef(false);
  const brandResumeTimer = useRef(null);

  const pauseBrandScroll = () => {
    brandPausedRef.current = true;
  };

  const resumeBrandScroll = () => {
    clearTimeout(brandResumeTimer.current);
    brandResumeTimer.current = setTimeout(() => {
      brandPausedRef.current = false;
    }, 1500);
  };

  useEffect(() => {
    const el = brandStripRef.current;
    if (!el) return undefined;

    let rafId = 0;
    const step = () => {
      if (!brandPausedRef.current && el.children.length > brands.length) {
        // Exact width of one logo copy = distance between the first
        // logo of copy 1 and copy 2 (includes flex gaps, excludes padding).
        const loopWidth =
          el.children[brands.length].offsetLeft - el.children[0].offsetLeft;
        if (loopWidth > 0) {
          el.scrollLeft += 0.8;
          if (el.scrollLeft >= loopWidth) el.scrollLeft -= loopWidth;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(brandResumeTimer.current);
    };
  }, []);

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
    <Layout
      title="Ritchie Street Chennai | Best Online Electronics Hub"
      description="Shop electronics, computer accessories, CCTV, laptops and technology products from Ritchie Street Chennai. Explore products, prices and online shopping."
    >
      <div className="mobile-home">

        {/* Banner Carousel (4 banners, one at a time) */}
        <MobileBannerCarousel />

        {/* Book a Service */}
        <section className="mobile-home-section mobile-home-services">
          <div className="mobile-service-card mobile-book-service">
            <div className="mobile-service-icon">
              <FaTools />
            </div>
            <div className="mobile-service-content">
              <h2>Book a Service</h2>
              <p>
                Need technical help? Find the right service professional near you —
                Laptop, Desktop, Printer, CCTV and Networking services.
              </p>
              <Link to="/book-service">BOOK NOW</Link>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Shop by Category</h2>
            <Link to="/categories">View All <FaArrowRight /></Link>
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

        {/* Trusted Brands */}
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Trusted Brands</h2>
          </div>
          <div
            className="mobile-brand-strip"
            ref={brandStripRef}
            onTouchStart={pauseBrandScroll}
            onTouchEnd={resumeBrandScroll}
            onTouchCancel={resumeBrandScroll}
            onMouseEnter={pauseBrandScroll}
            onMouseLeave={resumeBrandScroll}
          >
            {[...brands, ...brands].map((brand, index) => (
              <div className="mobile-brand-logo" key={`${brand.name}-${index}`}>
                <img src={brand.img} alt={brand.name} loading="lazy" />
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Why Choose Us</h2>
          </div>
          <div className="mobile-benefit-grid">
            {whyChooseData.map((item) => (
              <div className="mobile-benefit-card" key={item.title}>
                <div className="mobile-benefit-icon">
                  <item.icon />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Buy From Ritchie Street */}
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Why Buy From Ritchie Street</h2>
          </div>
          <div className="mobile-benefit-grid">
            {whyBuyData.map((item) => (
              <div className="mobile-benefit-card" key={item.title}>
                <div className="mobile-benefit-icon">
                  <item.icon />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </Layout>
  );
};

export default MobileHome;
