import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/woocommerce';
import { getServicePaymentInfo } from '../api/ServiceNetwork';
import Layout from '../api/Layout';
import DesktopProductGrid from './DesktopProductGrid';
import DesktopBannerCarousel from './DesktopBannerCarousel';
import {
  FaArrowRight,
  FaCheck,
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
  { name: 'iPad & Tablets', image: '/mobile-images/ipad.webp', slug: 'ipads-tablets' },
  { name: 'CCTV', image: '/mobile-images/cctv-1.webp', slug: 'cctvs' },
  { name: 'Other Products', image: '/mobile-images/other.webp', slug: 'others' }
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

const engineerBenefits = [
  'Local Customer Enquiries',
  'Choose Service Locations',
  'Manage Your Dashboard'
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

// Desktop homepage - same content and data as the app MobileHome,
// arranged for wide screens with the shared orange/white identity.
const DesktopHome = ({ onPriceCompare }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [snPaymentInfo, setSnPaymentInfo] = useState(null);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      try {
        // Prefer products marked "featured" in WooCommerce (max 10).
        // Fall back to the latest 10 only if none are designated featured.
        let data = await getProducts({ featured: true, per_page: 10 });
        if (!data || data.length === 0) {
          data = await getProducts({ per_page: 10 });
        }
        if (active) setProducts((data || []).slice(0, 10));
      } catch (err) {
        if (active) setError('Unable to load products. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProducts();
    getServicePaymentInfo()
      .then((data) => { if (data && data.success) setSnPaymentInfo(data); })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const subscriptionAmount = snPaymentInfo?.subscription_amount;

  return (
    <Layout
      title="Ritchie Street Chennai | Best Online Electronics Hub"
      description="Shop electronics, computer accessories, CCTV, laptops and technology products from Ritchie Street Chennai. Explore products, prices and online shopping."
    >
      <div className="rsd-home">

        <DesktopBannerCarousel />

        {/* Book a Service + Engineer Network - side by side on desktop */}
        <section className="rsd-section rsd-services-row">
          <div className="rsd-service-card rsd-book-service">
            <div className="rsd-service-icon"><FaTools /></div>
            <div className="rsd-service-content">
              <h2>Book a Service</h2>
              <p>
                Need technical help? Find the right service professional near you —
                Laptop, Desktop, Printer, CCTV and Networking services.
              </p>
              <Link to="/book-service" className="rsd-btn-primary">BOOK NOW</Link>
            </div>
          </div>

          <div className="rsd-service-card rsd-engineer-service">
            <div className="rsd-service-icon">
              <img src="/images/engineer.png" alt="Service engineer" />
            </div>
            <div className="rsd-service-content">
              <h2>Engineer Login</h2>
              <p className="rsd-eng-heading">ARE YOU A SERVICE ENGINEER?</p>
              <p>
                Turn your technical skills into business opportunities — join the
                RitchieStreet Service Network and connect with local customers.
              </p>
              <ul className="rsd-eng-benefits">
                {engineerBenefits.map((benefit) => (
                  <li key={benefit}>
                    <FaCheck /> {benefit}
                  </li>
                ))}
              </ul>
              {subscriptionAmount != null && (
                <p className="rsd-eng-fee">
                  Monthly membership <strong>₹{Number(subscriptionAmount).toLocaleString('en-IN')}/month</strong>
                </p>
              )}
              <div className="rsd-engineer-actions">
                <Link to="/engineer-login" className="rsd-btn-primary">ENGINEER LOGIN</Link>
                <Link to="/service-engineer-registration" className="rsd-btn-outline">REGISTER NOW</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Shop by Category</h2>
            <Link to="/categories" className="rsd-section-link">
              View All <FaArrowRight />
            </Link>
          </div>

          <div className="rsd-category-grid">
            {categories.map((category) => (
              <Link
                to={`/category/${category.slug}`}
                className="rsd-category-card"
                key={category.slug}
              >
                <div className="rsd-category-image">
                  <img src={category.image} alt={category.name} loading="lazy" />
                </div>
                <span>{category.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Featured Products</h2>
            <Link to="/products" className="rsd-section-link">
              View All <FaArrowRight />
            </Link>
          </div>

          {loading ? (
            <p className="rsd-loading">Loading products...</p>
          ) : error ? (
            <p className="rsd-error">{error}</p>
          ) : (
            <DesktopProductGrid
              products={products}
              onPriceCompare={onPriceCompare}
            />
          )}
        </section>

        {/* Explore More */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Explore More</h2>
          </div>

          <div className="rsd-collection-grid">
            {collections.map((item) => (
              <Link
                to={`/category/${item.slug}`}
                className="rsd-collection-card"
                key={item.slug}
              >
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="rsd-collection-info">
                  <span>{item.name}</span>
                  <FaArrowRight />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Trusted Brands */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Trusted Brands</h2>
          </div>
          <div className="rsd-brand-grid">
            {brands.map((brand) => (
              <div className="rsd-brand-logo" key={brand.name}>
                <img src={brand.img} alt={brand.name} loading="lazy" />
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Why Choose Us</h2>
          </div>
          <div className="rsd-benefit-grid">
            {whyChooseData.map((item) => (
              <div className="rsd-benefit-card" key={item.title}>
                <div className="rsd-benefit-icon"><item.icon /></div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Buy From Ritchie Street */}
        <section className="rsd-section">
          <div className="rsd-section-heading">
            <h2>Why Buy From Ritchie Street</h2>
          </div>
          <div className="rsd-benefit-grid">
            {whyBuyData.map((item) => (
              <div className="rsd-benefit-card" key={item.title}>
                <div className="rsd-benefit-icon"><item.icon /></div>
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

export default DesktopHome;
