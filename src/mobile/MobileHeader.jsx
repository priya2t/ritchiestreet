import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';
import { searchSuggestions, incrementVisitorCount } from '../api/wordpress';
import { getCategories } from '../api/woocommerce';
import { decodeHTMLEntities } from '../utils/htmlEntityDecoder';

// Simple debounce hook
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
};

const MAX_SUGGESTIONS = 6;

const MobileHeader = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);

  const searchRef = useRef(null);
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const cartCount = useCartStore((state) =>
    state.cart.reduce(
      (total, item) => total + (Number(item.quantity) || 0),
      0
    )
  );

  const closeMenu = () => setMenuOpen(false);

  // Visitor count tracking - same WordPress endpoint the desktop
  // Header used, now owned by the unified mobile header.
  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const data = await incrementVisitorCount();
        if (data && data.success) {
          setVisitorCount(data.total);
        } else {
          setVisitorCount(0);
        }
      } catch (error) {
        console.error('Error tracking visitor:', error);
        setVisitorCount(0);
      }
    };

    trackVisitor();
  }, []);

  // Keep the keyword only within a search session (/search and product
  // detail opened from results). Clear it on every other route so the
  // Home page and unrelated pages always show an empty search box.
  useEffect(() => {
    if (location.pathname === '/search') {
      const q = new URLSearchParams(location.search).get('q') || '';
      setSearchTerm(q);
    } else if (!location.pathname.startsWith('/product/')) {
      setSearchTerm('');
    }
  }, [location.pathname, location.search]);

  // Close the suggestions dropdown whenever the route changes
  useEffect(() => {
    setShowSuggestions(false);
  }, [location.pathname]);

  // Load product categories once (cached Store API request) for suggestions
  useEffect(() => {
    let active = true;
    getCategories()
      .then((data) => {
        if (active && Array.isArray(data)) setCategories(data);
      })
      .catch((err) => console.error('Error fetching categories:', err));
    return () => {
      active = false;
    };
  }, []);

  // Fetch matching products when the debounced search term changes
  useEffect(() => {
    const term = debouncedSearchTerm.trim();
    if (term.length < 2) {
      setProducts([]);
      setHasSearched(false);
      setLoadingSuggestions(false);
      return;
    }

    let active = true;
    setLoadingSuggestions(true);
    setHasSearched(false);

    searchSuggestions(term)
      .then((data) => {
        if (!active) return;
        setProducts(data && data.success ? data.products || [] : []);
      })
      .catch((err) => {
        console.error('Error fetching suggestions:', err);
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) {
          setLoadingSuggestions(false);
          setHasSearched(true);
        }
      });

    return () => {
      active = false;
    };
  }, [debouncedSearchTerm]);

  // Build keyword suggestions from real product names and category names
  const suggestions = useMemo(() => {
    const term = debouncedSearchTerm.trim().toLowerCase();
    if (term.length < 2) return [];

    const categoryMatches = categories
      .filter((cat) => cat.name && cat.name.toLowerCase().includes(term))
      .slice(0, 3)
      .map((cat) => cat.name.trim());

    const productMatches = products
      .map((product) => decodeHTMLEntities(product.name).trim())
      .filter(Boolean)
      .slice(0, 6);

    const seen = new Set();
    const list = [];
    [...categoryMatches, ...productMatches].forEach((text) => {
      const key = text.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(text);
      }
    });

    return list.slice(0, MAX_SUGGESTIONS);
  }, [debouncedSearchTerm, products, categories]);

  // Close suggestions when tapping outside the search area
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const submitSearch = (keyword) => {
    const term = (keyword || '').trim();
    if (term.length === 0) return;
    setShowSuggestions(false);
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    submitSearch(searchTerm);
  };

  const handleSuggestionClick = (suggestion) => {
    submitSearch(suggestion);
  };

  const handleSearchInputChange = (e) => {
    setSearchTerm(e.target.value);
    if (e.target.value.trim().length >= 2) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const keyword = searchTerm.trim();
  const showPanel = showSuggestions && keyword.length >= 2;

  return (
    <header className="mobile-header">
      <div className="mobile-header-top">

        <Link to="/shop" className="mobile-brand">
          <img src="/images/logo.webp" alt="RitchieStreet" />
        </Link>

        <div className="mobile-header-actions">

          <button
            type="button"
            onClick={() => navigate('/my-account')}
            aria-label="My Account"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          </button>

          <button
            type="button"
            className="mobile-cart-action"
            onClick={() => navigate('/cart')}
            aria-label="Shopping Cart"
          >
            <svg viewBox="0 0 24 24">
              <circle cx="9" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M1 1h3l3.5 14h12L23 6H5" />
            </svg>

            {cartCount > 0 && (
              <span className="mobile-cart-badge">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            aria-expanded={menuOpen}
          >
            <svg viewBox="0 0 24 24">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>

        </div>
      </div>

      <div className="mobile-visitor-bar">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <span>Visitors Count: {visitorCount.toLocaleString()}</span>
      </div>

      <div className="mobile-search-wrap" ref={searchRef}>
        <form className="mobile-search" onSubmit={handleSearch}>
          <input
            type="text"
            className="mobile-search-input"
            placeholder="Search products, brands and categories..."
            value={searchTerm}
            onChange={handleSearchInputChange}
            onFocus={() => {
              if (searchTerm.trim().length >= 2) {
                setShowSuggestions(true);
              }
            }}
            aria-label="Search products"
            autoComplete="off"
          />
          <button type="submit" className="mobile-search-submit" aria-label="Search">
            <svg viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>

        {showPanel && (
          <div className="mobile-search-suggestions">
            {loadingSuggestions && suggestions.length === 0 && (
              <div className="mobile-search-suggest-status">Searching...</div>
            )}
            {!loadingSuggestions && hasSearched && suggestions.length === 0 && (
              <div className="mobile-search-suggest-status">No matching products found</div>
            )}
            {suggestions.length > 0 && (
              <ul className="mobile-search-suggest-list">
                {suggestions.map((suggestion, index) => (
                  <li
                    key={`${suggestion}-${index}`}
                    className="mobile-search-suggest-item"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    <svg
                      className="mobile-search-suggest-icon"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <span className="mobile-search-suggest-text">{suggestion}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {menuOpen && (
        <div className="mobile-menu">

          <div className="mobile-menu-heading">
            <strong>MENU</strong>
            <button type="button" onClick={closeMenu}>×</button>
          </div>

          <Link to="/shop" onClick={closeMenu}>Home</Link>
          <Link to="/categories" onClick={closeMenu}>Categories</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/services" onClick={closeMenu}>Services</Link>
          <Link to="/book-service" onClick={closeMenu}>Book a Service</Link>
          <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
          <Link to="/engineer-login" onClick={closeMenu}>Engineer Login</Link>
          <Link to="/service-engineer-registration" onClick={closeMenu}>Engineer Sign Up</Link>

        </div>
      )}
    </header>
  );
};

export default MobileHeader;
