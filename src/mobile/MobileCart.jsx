import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../api/cartStore';
import { useUserStore } from '../api/userStore';
import Layout from '../api/Layout';
import { useAdvancePayment } from '../hooks/useAdvancePayment';
import AdvancePaymentNotice from '../components/AdvancePaymentNotice';
import { decodeHTMLEntities } from '../utils/htmlEntityDecoder';

const MobileCart = () => {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    getCartCount,
    getShippingCharge,
    getGrandTotal
  } = useCartStore();
  const { isAuthenticated } = useUserStore();
  const { isRequired, acknowledged, setAcknowledged } = useAdvancePayment(cart, getGrandTotal);
  const [redirectMessage, setRedirectMessage] = useState('');
  const [selectedItems, setSelectedItems] = useState([]);

  // Display any message passed back from Checkout when advance payment validation fails
  useEffect(() => {
    const message = sessionStorage.getItem('advance_payment_message');
    if (message) {
      setRedirectMessage(message);
      sessionStorage.removeItem('advance_payment_message');
    }
  }, []);

  // Bulk selection - same behaviour as the desktop cart: checkboxes only
  // drive deletion; totals are always calculated from the full cart.
  const handleSelectItem = (itemId) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === cart.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cart.map(item => item.id));
    }
  };

  const handleBulkDelete = () => {
    selectedItems.forEach(itemId => removeFromCart(itemId));
    setSelectedItems([]);
  };

  const isProceeding = useRef(false);

  const handleProceedToCheckout = useCallback(() => {
    if (isProceeding.current) return;
    isProceeding.current = true;

    if (isRequired && !acknowledged) {
      isProceeding.current = false;
      return;
    }

    if (!isAuthenticated) {
      sessionStorage.setItem('redirectAfterLogin', '/checkout');
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  }, [isRequired, acknowledged, isAuthenticated, navigate]);

  if (cart.length === 0) {
    return (
      <Layout title="Cart | Ritchie Street" description="Review your selected Ritchie Street products before checkout.">
        <main className="mobile-home">
          <section className="mobile-home-section">
            <div className="mobile-section-heading">
              <h2>Shopping Cart</h2>
            </div>
            <p className="mobile-products-empty">Your cart is empty.</p>
            <Link to="/shop" className="mobile-cart-continue-btn">Continue Shopping</Link>
          </section>
        </main>
      </Layout>
    );
  }

  return (
    <Layout title="Cart | Ritchie Street" description="Review your selected Ritchie Street products before checkout.">
      <div className="mobile-home mobile-cart-page">
        <section className="mobile-home-section">
          <div className="mobile-section-heading">
            <h2>Shopping Cart</h2>
            <span className="mobile-products-count">{getCartCount()} items</span>
          </div>

          <div className="mobile-cart-select-bar">
            <label className="mobile-cart-select-all">
              <input
                type="checkbox"
                checked={cart.length > 0 && selectedItems.length === cart.length}
                onChange={handleSelectAll}
                aria-label="Select all items"
              />
              <span>Select All</span>
            </label>
            {selectedItems.length > 0 && (
              <button
                type="button"
                className="mobile-cart-delete-selected"
                onClick={handleBulkDelete}
              >
                Delete ({selectedItems.length})
              </button>
            )}
          </div>

          <div className="mobile-cart-list">
            {cart.map((item) => (
              <div key={item.id} className={`mobile-cart-item${selectedItems.includes(item.id) ? ' selected' : ''}`}>
                <input
                  type="checkbox"
                  className="mobile-cart-item-check"
                  checked={selectedItems.includes(item.id)}
                  onChange={() => handleSelectItem(item.id)}
                  aria-label={`Select ${decodeHTMLEntities(item.name)}`}
                />
                <Link to={`/product/${item.id}`} className="mobile-cart-item-image">
                  {item.images && item.images.length > 0 ? (
                    <img src={item.images[0].src} alt={decodeHTMLEntities(item.name)} loading="lazy" />
                  ) : (
                    <span className="mobile-cart-item-noimg">No Image</span>
                  )}
                </Link>

                <div className="mobile-cart-item-info">
                  <Link to={`/product/${item.id}`} className="mobile-cart-item-name">
                    {decodeHTMLEntities(item.name)}
                  </Link>
                  <span className="mobile-cart-item-price">
                    ₹{(Number(item.price) || 0).toFixed(2)}
                  </span>

                  <div className="mobile-cart-qty">
                    <button
                      type="button"
                      className="mobile-cart-qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="mobile-cart-qty-value">{item.quantity}</span>
                    <button
                      type="button"
                      className="mobile-cart-qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="mobile-cart-item-side">
                  <span className="mobile-cart-item-subtotal">
                    ₹{((Number(item.price) || 0) * (Number(item.quantity) || 1)).toFixed(2)}
                  </span>
                  <button
                    type="button"
                    className="mobile-cart-remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${decodeHTMLEntities(item.name)}`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 6h18" />
                      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6M14 11v6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mobile-cart-totals">
            <h3 className="mobile-cart-totals-title">Cart Totals</h3>

            <div className="mobile-cart-total-row">
              <span>Subtotal</span>
              <span>₹{getCartTotal().toFixed(2)}</span>
            </div>
            <div className="mobile-cart-total-row">
              <span>Shipping</span>
              <span>{getShippingCharge() === 0 ? 'Free' : `₹${getShippingCharge().toFixed(2)}`}</span>
            </div>
            <div className="mobile-cart-total-row mobile-cart-grand-total">
              <span>Grand Total</span>
              <span>₹{getGrandTotal().toFixed(2)}</span>
            </div>

            <p className="mobile-cart-gst-note">All prices are inclusive of GST.</p>

            {isRequired && (
              <AdvancePaymentNotice
                acknowledged={acknowledged}
                onAcknowledge={setAcknowledged}
                message={redirectMessage}
              />
            )}

            <button
              type="button"
              className="mobile-cart-checkout-btn"
              onClick={handleProceedToCheckout}
              disabled={isRequired && !acknowledged}
            >
              Proceed to Checkout
            </button>
          </div>

          <Link to="/shop" className="mobile-cart-continue-btn">
            Continue Shopping
          </Link>
        </section>
      </div>
    </Layout>
  );
};

export default MobileCart;
