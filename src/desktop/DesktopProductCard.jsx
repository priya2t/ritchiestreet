import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';
import Toast from '../components/Toast';
import BestPriceCheck from '../components/BestPriceCheck';
import { hasCompetitorUrls } from '../utils/priceIntelligence';
import { decodeHTMLEntities } from '../utils/htmlEntityDecoder';

const PLACEHOLDER_IMG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23f8fafc'/%3E%3Ctext x='100' y='105' text-anchor='middle' fill='%2394a3b8' font-size='13'%3ENo Image%3C/text%3E%3C/svg%3E";

// Desktop product card - same data/logic as MobileProductCard,
// presented with desktop sizing inside the .rs-desktop shell.
const DesktopProductCard = ({ product, onPriceCompare }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const [showToast, setShowToast] = useState(false);
  const [imgError, setImgError] = useState(false);

  const prices = product.prices || {};
  const divisor = Math.pow(10, prices.currency_minor_unit || 2);

  const price = Number(prices.price || 0) / divisor;
  const regularPrice = Number(prices.regular_price || 0) / divisor;

  const hasDiscount = regularPrice > price && price > 0;

  const discount = hasDiscount
    ? Math.round(((regularPrice - price) / regularPrice) * 100)
    : 0;

  const imageUrl = product.images?.[0]?.src || PLACEHOLDER_IMG;

  const showCompare = hasCompetitorUrls(product);

  const handleAddToCart = () => {
    if (price <= 0) return;

    addToCart({
      id: product.id,
      name: decodeHTMLEntities(product.name),
      price,
      images: product.images,
      prices: product.prices
    });

    setShowToast(true);
  };

  return (
    <article className="rsd-product-card">
      <Link to={`/product/${product.id}`} className="rsd-product-image">
        {discount > 0 && (
          <span className="rsd-discount-badge">{discount}% OFF</span>
        )}
        <img
          src={imgError ? PLACEHOLDER_IMG : imageUrl}
          alt={decodeHTMLEntities(product.name)}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      </Link>

      <div className="rsd-product-info">
        <Link to={`/product/${product.id}`} className="rsd-product-name">
          {decodeHTMLEntities(product.name)}
        </Link>

        <div className="rsd-product-pricing">
          <strong>
            ₹{price > 0 ? price.toLocaleString('en-IN') : '—'}
          </strong>
          {hasDiscount && (
            <del>₹{regularPrice.toLocaleString('en-IN')}</del>
          )}
        </div>

        {hasDiscount && (
          <span className="rsd-product-savings">
            You save ₹{(regularPrice - price).toLocaleString('en-IN')}
          </span>
        )}

        <div className="rsd-product-actions">
          <button
            type="button"
            className="rsd-add-button"
            onClick={handleAddToCart}
            disabled={price <= 0}
          >
            + ADD
          </button>

          {showCompare && (
            <BestPriceCheck
              onClick={() => onPriceCompare?.(product, price)}
              disabled={price <= 0}
              compact={true}
              text="Market Price Comparison"
            />
          )}
        </div>
      </div>

      {showToast && (
        <Toast
          message="Product added to the cart"
          duration={1500}
          onClose={() => setShowToast(false)}
        />
      )}
    </article>
  );
};

export default React.memo(DesktopProductCard);
