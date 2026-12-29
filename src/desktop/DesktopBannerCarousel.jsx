import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// Desktop banner carousel - same four banners and autoplay timing as
// the app carousel, presented with arrows and a wider aspect ratio.
const banners = [
  { image: '/mobile-images/refurbished.webp', alt: 'Refurbished Products', link: '/category/refurbished' },
  { image: '/mobile-images/used.webp', alt: 'Used Products', link: '/category/used' },
  { image: '/mobile-images/rental.webp', alt: 'Rental Products', link: '/category/rental' },
  { image: '/mobile-images/tally.webp', alt: 'Tally banner', link: null }
];

const SLIDE_MS = 5000;

const DesktopBannerCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [paused]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const goTo = useCallback((index) => {
    setCurrent((index + banners.length) % banners.length);
  }, []);

  const pauseThenResume = useCallback(() => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 6000);
  }, []);

  return (
    <section
      className="rsd-banner"
      aria-label="Promotional banners"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="rsd-banner-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div className="rsd-banner-slide" key={banner.image}>
            {banner.link ? (
              <Link to={banner.link} aria-label={banner.alt}>
                <img
                  src={banner.image}
                  alt={banner.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </Link>
            ) : (
              <img
                src={banner.image}
                alt={banner.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            )}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="rsd-banner-arrow rsd-banner-prev"
        aria-label="Previous banner"
        onClick={() => { goTo(current - 1); pauseThenResume(); }}
      >
        <FaChevronLeft />
      </button>
      <button
        type="button"
        className="rsd-banner-arrow rsd-banner-next"
        aria-label="Next banner"
        onClick={() => { goTo(current + 1); pauseThenResume(); }}
      >
        <FaChevronRight />
      </button>

      <div className="rsd-banner-dots">
        {banners.map((banner, index) => (
          <button
            type="button"
            key={banner.image}
            className={`rsd-banner-dot ${index === current ? 'active' : ''}`}
            aria-label={`Go to banner ${index + 1}`}
            aria-current={index === current}
            onClick={() => {
              goTo(index);
              pauseThenResume();
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default DesktopBannerCarousel;
