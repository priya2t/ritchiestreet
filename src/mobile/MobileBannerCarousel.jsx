import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';

// Single mobile-app banner carousel.
// Exactly four banners, one slide per banner, autoplay every 4 seconds.
const banners = [
  { image: '/mobile-images/refurbished.webp', alt: 'Refurbished Products', link: '/category/refurbished' },
  { image: '/mobile-images/used.webp', alt: 'Used Products', link: '/category/used' },
  { image: '/mobile-images/rental.webp', alt: 'Rental Products', link: '/category/rental' },
  { image: '/mobile-images/tally.webp', alt: 'Tally banner', link: null }
];

const SLIDE_MS = 4000;
const RESUME_MS = 5000;
const SWIPE_THRESHOLD = 40;

const MobileBannerCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const resumeTimer = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [paused]);

  // Clear any pending autoplay-resume timer on unmount.
  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const goTo = useCallback((index) => {
    setCurrent((index + banners.length) % banners.length);
  }, []);

  // Pause autoplay while the user interacts; resume shortly after.
  const pauseThenResume = useCallback(() => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), RESUME_MS);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    pauseThenResume();
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > SWIPE_THRESHOLD) {
      goTo(current + (diff < 0 ? 1 : -1));
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="mobile-banner-carousel"
      aria-label="Promotional banners"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="mobile-banner-track"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div className="mobile-banner-slide" key={banner.image}>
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

      <div className="mobile-banner-dots">
        {banners.map((banner, index) => (
          <button
            type="button"
            key={banner.image}
            className={`mobile-banner-dot ${index === current ? 'active' : ''}`}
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

export default MobileBannerCarousel;
