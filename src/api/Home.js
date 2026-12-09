import React, { useState, useEffect, useMemo, useCallback, useRef, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from './woocommerce';
import Layout from './Layout';
import { FaShippingFast, FaUndo, FaMoneyBillWave, FaHeadset, FaAward, FaTruck, FaTools, FaLock, FaCheck } from 'react-icons/fa';
import { getServicePaymentInfo } from './ServiceNetwork';
import './Home.css';

const CategoriesSection = React.lazy(() => import('../components/CategoriesSection'));
const ProductTicker = React.lazy(() => import('../components/ProductTicker'));
const BrandLogos = React.lazy(() => import('../components/BrandLogos'));

const BenefitCard = React.memo(({ icon: Icon, title, desc, accent }) => (
  <article className={`premium-card premium-card--${accent}`} aria-label={title}>
    <div className="premium-card__badge" aria-hidden="true">
      <Icon />
    </div>
    <h3 className="premium-card__title">{title}</h3>
    <p className="premium-card__desc">{desc}</p>
  </article>
));

const bookServiceCats = [
  { img: '/images/laptop1.webp', label: 'Laptop Repair' },
  { img: '/images/desktop.webp', label: 'Desktop Repair' },
  { img: '/images/printer.webp', label: 'Printer Service' },
  { img: '/images/cctv.webp', label: 'CCTV Services' },
  { img: '/images/connecting.webp', label: 'Networking & Wi-Fi' },
];

const engineerBenefits = [
  'Local Customer Enquiries',
  'Choose Service Locations',
  'Manage Your Dashboard',
];


const whyChooseData = [
  { icon: FaShippingFast, title: 'Free Shipping', desc: 'Fast & reliable delivery on all orders above Rs 1000.', accent: 'blue' },
  { icon: FaUndo, title: 'Easy Replacements', desc: 'Hassle-free replacements within 7 days.', accent: 'green' },
  { icon: FaMoneyBillWave, title: 'Cash On Delivery', desc: 'Multiple safe payment options.', accent: 'purple' },
  { icon: FaHeadset, title: '24/7 Support', desc: 'Expert assistance whenever you need help.', accent: 'orange' },
];

const whyBuyData = [
  { icon: FaAward, title: 'Genuine Products', desc: '100% authentic products from authorized dealers.', accent: 'blue' },
  { icon: FaTruck, title: 'Fast Delivery', desc: 'Quick delivery across Chennai and nearby locations.', accent: 'orange' },
  { icon: FaTools, title: 'Expert Support', desc: 'Professional technical guidance before and after purchase.', accent: 'purple' },
  { icon: FaLock, title: 'Secure Shopping', desc: 'Trusted checkout with encrypted payment protection.', accent: 'green' },
];

const Home = ({ onPriceCompare }) => {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [promoSlide, setPromoSlide] = useState(0);
  const [isPromoPaused, setIsPromoPaused] = useState(false);
  const [snPaymentInfo, setSnPaymentInfo] = useState(null);
  const mainRef = useRef(null);
  const heroRef = useRef(null);

  const banners = useMemo(() => [
    { image: '/images/slider1A.webp', alt: 'Ritchie Street Shopping banner', link: null },
    { image: '/images/slider2A.webp', alt: 'Services banner', link: '/services' },
    { image: '/images/slider3A.webp', alt: 'Other Enquiries banner', link: '/contact' },
    { image: '/images/tally.webp', alt: 'Tally banner', link: null }
  ], []);

  const promoBanners = useMemo(() => [
    { image: '/images/coming_soon_banner.webp', alt: 'Products coming soon', link: null },
    { image: '/images/refurbished.webp', alt: 'Refurbished Products', link: '/category/refurbished' },
    { image: '/images/used.webp', alt: 'Used Products', link: '/category/used' },
    { image: '/images/rental.webp', alt: 'Rental Products', link: '/category/rental' }
  ], []);

  useEffect(() => {
    fetchProducts();
    getServicePaymentInfo()
      .then((data) => { if (data && data.success) setSnPaymentInfo(data); })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;
    const id = requestAnimationFrame(() => {
      main.classList.add('home-ready');
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!isPaused) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPaused, banners]);

  useEffect(() => {
    if (!isPromoPaused) {
      const interval = setInterval(() => {
        setPromoSlide((prev) => (prev + 1) % promoBanners.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPromoPaused, promoBanners]);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
      setProductsLoading(false);
    } catch (err) {
      setError('Failed to fetch products');
      setProductsLoading(false);
    }
  };

  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  const goToPrevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  }, [banners]);

  const goToNextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  }, [banners]);

  const goToPromoSlide = useCallback((index) => {
    setPromoSlide(index);
  }, []);

  const goToPrevPromoSlide = useCallback(() => {
    setPromoSlide((prev) => (prev - 1 + promoBanners.length) % promoBanners.length);
  }, [promoBanners]);

  const goToNextPromoSlide = useCallback(() => {
    setPromoSlide((prev) => (prev + 1) % promoBanners.length);
  }, [promoBanners]);

  const subscriptionAmount = snPaymentInfo?.subscription_amount;

  return (
    <Layout
  title="Ritchie Street Chennai | Best Online Electronics Hub"
  description="Shop electronics, computer accessories, CCTV, laptops and technology products from Ritchie Street Chennai. Explore products, prices and online shopping."
>
      <main ref={mainRef} className="home">
        {/* Hero Section - Premium Carousel + Right Panel */}
        <section ref={heroRef} className="hero-section">
          {/* Left: Slider */}
          <div className="hero-left">
            <div
              className="hero-carousel"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className="hero-carousel-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {banners.map((banner, index) => (
                  <div
                    key={index}
                    className={`hero-carousel-slide ${index === currentSlide ? 'active' : ''}`}
                  >
                    {banner.link ? (
                      <Link to={banner.link} className="hero-slide-link">
                        <img
                          src={banner.image}
                          alt={banner.alt}
                          width="675"
                          height="360"
                          {...(index === 0
                            ? { fetchPriority: 'high', loading: 'eager', decoding: 'async' }
                            : { loading: 'lazy', decoding: 'async' })}
                        />
                      </Link>
                    ) : (
                      <img
                        src={banner.image}
                        alt={banner.alt}
                        width="675"
                        height="360"
                        {...(index === 0
                          ? { fetchPriority: 'high', decoding: 'async' }
                          : { loading: 'lazy', decoding: 'async' })}
                      />
                    )}
                  </div>
                ))}
              </div>

              <button className="hero-carousel-arrow hero-carousel-arrow-prev" onClick={goToPrevSlide}>‹</button>
              <button className="hero-carousel-arrow hero-carousel-arrow-next" onClick={goToNextSlide}>›</button>

              <div className="hero-carousel-dots">
                {banners.map((_, index) => (
                  <button
                    key={index}
                    className={`hero-carousel-dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Business Panel */}
          <div className="hero-right">

            {/* Book a Service */}
            <div className="hrp-card hbp-book">
              <div className="hrp-card-title">Book a Service</div>
              <div className="hbp-book-heading">Need Technical Help?</div>
              <p className="hbp-book-sub">Find the Right Service Professional Near You!</p>
              <div className="hbp-book-cats">
                {bookServiceCats.map((c) => (
                  <span key={c.label} className="hbp-book-cat">
                    <img src={c.img} alt={c.label} width="30" height="30" loading="lazy" decoding="async" />
                    <span>{c.label}</span>
                  </span>
                ))}
              </div>
              <p className="hbp-book-text">
                Laptop, Desktop, Printer, CCTV and Networking Services. Connect with
                experienced local professionals through RitchieStreet.
              </p>
              <Link to="/book-service" className="hbp-book-btn">BOOK NOW</Link>
            </div>

            {/* Engineer Login / Join the network */}
            <div className="hrp-card hbp-engineer">
              <div className="hrp-card-title">Engineer Login</div>
              <div className="hbp-eng-body">
                <div className="hbp-tech" aria-hidden="true">
                  <img className="hbp-tech-svg" src="/images/engineer.png" alt="RitchieStreet service engineer" />
                </div>
                <div className="hbp-eng-main">
                  <div className="hbp-eng-heading">ARE YOU A SERVICE ENGINEER?</div>
                  <p className="hbp-eng-sub">
                    Turn Your Technical Skills Into Business Opportunities!
                  </p>
                  <ul className="hbp-eng-benefits">
                    {engineerBenefits.map((b) => (
                      <li key={b}><FaCheck /> {b}</li>
                    ))}
                  </ul>
                  <p className="hbp-eng-text">
                    Join the RitchieStreet Service Network and connect with customers
                    looking for technical services in your locality.
                  </p>
                </div>
              </div>
              <div className="hbp-eng-foot">
                <div className="hbp-eng-membership">
                  MONTHLY MEMBERSHIP
                  {subscriptionAmount != null && (
                    <strong>₹{Number(subscriptionAmount).toLocaleString('en-IN')}/month</strong>
                  )}
                </div>
                <div className="hbp-eng-actions">
                  <Link to="/engineer-login" className="hbp-btn hbp-btn--ghost">
                    ENGINEER LOGIN
                  </Link>
                  <Link to="/service-engineer-registration" className="hbp-btn hbp-btn--primary">
                    REGISTER NOW
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Coming Soon Banner - Promo Slider */}
        <div className="coming-soon-banner coming-soon-banner--home">
          <div
            className="promo-carousel"
            onMouseEnter={() => setIsPromoPaused(true)}
            onMouseLeave={() => setIsPromoPaused(false)}
          >
            <div className="promo-carousel-track" style={{ transform: `translateX(-${promoSlide * 100}%)` }}>
              {promoBanners.map((banner, index) => (
                <div
                  key={index}
                  className={`promo-carousel-slide ${index === promoSlide ? 'active' : ''}`}
                >
                  {banner.link ? (
                    <Link to={banner.link} className="promo-slide-link">
                      <img
                        src={banner.image}
                        alt={banner.alt}
                        width="1200"
                        height="300"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                  ) : (
                    <img
                      src={banner.image}
                      alt={banner.alt}
                      width="1200"
                      height="300"
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
              ))}
            </div>

            <button className="promo-carousel-arrow promo-carousel-arrow-prev" onClick={goToPrevPromoSlide}>‹</button>
            <button className="promo-carousel-arrow promo-carousel-arrow-next" onClick={goToNextPromoSlide}>›</button>

            <div className="promo-carousel-dots">
              {promoBanners.map((_, index) => (
                <button
                  key={index}
                  className={`promo-carousel-dot ${index === promoSlide ? 'active' : ''}`}
                  onClick={() => goToPromoSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>

        <Suspense fallback={<div />}>
          {/* Categories Section */}
          <CategoriesSection />

          {/* Featured Products Section */}
          <section className="featured-products-section">
            <div className="section-header">
              <h2 className="section-title">Featured Products</h2>
            </div>
            {productsLoading ? (
              <div className="loading">Loading products...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : (
              <ProductTicker products={products} onPriceCompare={onPriceCompare} />
            )}
          </section>

          {/* Trusted Brands Section */}
          <BrandLogos />
        </Suspense>

        {/* Why Choose Us Section */}
        <section className="premium-section" aria-labelledby="why-choose-title">
          <div className="premium-section__inner">
            <div className="premium-section__header">
              <h2 id="why-choose-title" className="premium-section__title">
                Why Choose Us
              </h2>
              <div className="premium-section__accent" aria-hidden="true"></div>
            </div>
            <div className="premium-section__grid">
              {whyChooseData.map((item) => (
                <BenefitCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

        {/* Why Buy From Ritchie Street Section */}
        <section className="premium-section premium-section--decorated" aria-labelledby="why-buy-title">
          <div className="premium-section__inner">
            <div className="premium-section__header">
              <h2 id="why-buy-title" className="premium-section__title">
                Why Buy From Ritchie Street
              </h2>
              <div className="premium-section__accent" aria-hidden="true"></div>
            </div>
            <div className="premium-section__grid">
              {whyBuyData.map((item) => (
                <BenefitCard key={item.title} {...item} />
              ))}
            </div>
          </div>
        </section>

      </main>
    </Layout>
  );
};

export default Home;
