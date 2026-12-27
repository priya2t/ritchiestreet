import React, { useEffect, useMemo, useState } from 'react';
import Layout from '../api/Layout';
import { getProducts } from '../api/woocommerce';
import { decodeHTMLEntities } from '../utils/htmlEntityDecoder';
import MobileProductGrid from './MobileProductGrid';

const PAGE_SIZE = 24;

const getPrice = (product) => {
  const prices = product.prices || {};
  const divisor = Math.pow(10, prices.currency_minor_unit || 2);
  return Number(prices.price || 0) / divisor;
};

const MobileProducts = ({ onPriceCompare }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    let active = true;

    const loadAllProducts = async () => {
      try {
        // Page through the full catalogue (Store API caps per_page at 100).
        let all = [];
        for (let page = 1; page <= 10; page += 1) {
          const batch = await getProducts({ per_page: 100, page });
          if (!batch || batch.length === 0) break;
          all = all.concat(batch);
          if (batch.length < 100) break;
        }
        if (active) setProducts(all);
      } catch (err) {
        if (active) setError('Unable to load products. Please try again.');
      } finally {
        if (active) setLoading(false);
      }
    };

    loadAllProducts();

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = term
      ? products.filter((product) =>
          decodeHTMLEntities(product.name).toLowerCase().includes(term)
        )
      : products;

    const sorted = [...list];
    switch (sortBy) {
      case 'price-low-high':
        return sorted.sort((a, b) => getPrice(a) - getPrice(b));
      case 'price-high-low':
        return sorted.sort((a, b) => getPrice(b) - getPrice(a));
      case 'newest':
        return sorted.sort((a, b) => (b.id || 0) - (a.id || 0));
      case 'featured':
      default:
        return sorted;
    }
  }, [products, search, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <Layout
      title="All Products - RitchieStreet"
      description="Browse the complete RitchieStreet electronics catalogue."
    >
      <div className="mobile-home mobile-products-page">
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>All Products</h2>
            {!loading && !error && (
              <span className="mobile-products-count">
                {filteredProducts.length} items
              </span>
            )}
          </div>

          {!loading && !error && products.length > 0 && (
            <div className="mobile-products-toolbar">
              <input
                type="search"
                className="mobile-products-search"
                placeholder="Search products..."
                value={search}
                onChange={handleSearchChange}
                aria-label="Search products"
              />
              <select
                className="mobile-products-sort"
                value={sortBy}
                onChange={handleSortChange}
                aria-label="Sort products"
              >
                <option value="featured">Default</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          )}

          {loading ? (
            <p className="mobile-loading">Loading products...</p>
          ) : error ? (
            <p className="mobile-error">{error}</p>
          ) : filteredProducts.length === 0 ? (
            <p className="mobile-products-empty">
              {search.trim() ? 'No products match your search.' : 'No products available.'}
            </p>
          ) : (
            <>
              <MobileProductGrid
                products={visibleProducts}
                onPriceCompare={onPriceCompare}
              />
              {hasMore && (
                <button
                  type="button"
                  className="mobile-load-more"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  Load More
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </Layout>
  );
};

export default MobileProducts;
