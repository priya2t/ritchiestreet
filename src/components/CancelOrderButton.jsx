import React, { useState } from 'react';
import { cancelOrder } from '../api/woocommerce';
import './CancelOrderButton.css';

export const CANCELLABLE_STATUSES = ['pending', 'processing', 'on-hold'];
export const CANCELLATION_WINDOW_MS = 12 * 60 * 60 * 1000; // 12 hours

// Returns 'eligible' | 'expired' | 'ineligible'
export const getCancellationEligibility = (status, dateCreated) => {
  if (!CANCELLABLE_STATUSES.includes((status || '').toLowerCase())) {
    return 'ineligible';
  }
  if (!dateCreated) {
    // No timestamp available (e.g. just-placed order summary) - the
    // server enforces the 12-hour rule regardless.
    return 'eligible';
  }
  const created = new Date(dateCreated).getTime();
  if (Number.isNaN(created)) return 'eligible';
  return Date.now() - created <= CANCELLATION_WINDOW_MS ? 'eligible' : 'expired';
};

const CancelOrderButton = ({ orderId, status, dateCreated, onCancelled, mobile = false }) => {
  const [showModal, setShowModal] = useState(false);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const eligibility = getCancellationEligibility(status, dateCreated);

  if (eligibility === 'ineligible') return null;

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await cancelOrder(orderId, reason.trim());
      if (res && res.success === false) {
        setError(res.message || 'Could not cancel the order. Please try again.');
        return;
      }
      setShowModal(false);
      setReason('');
      if (onCancelled) onCancelled(orderId);
    } catch (err) {
      const data = err.response?.data;
      setError(
        data?.message ||
        data?.error ||
        err.message ||
        'Could not cancel the order. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (eligibility === 'expired') {
    return (
      <span className={`co-expired-note${mobile ? ' co-expired-note--mobile' : ''}`}>
        Cancellation window (12 hours) has closed
      </span>
    );
  }

  return (
    <>
      <button
        type="button"
        className={`co-cancel-btn${mobile ? ' co-cancel-btn--mobile' : ''}`}
        onClick={() => { setError(''); setShowModal(true); }}
      >
        Cancel Order
      </button>

      {showModal && (
        <div className="co-modal-overlay" onClick={() => !loading && setShowModal(false)}>
          <div className="co-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-labelledby="co-modal-title">
            <h3 id="co-modal-title" className="co-modal-title">Cancel Order #{orderId}?</h3>
            <p className="co-modal-text">
              This will permanently cancel your order. This action cannot be undone.
            </p>

            <label className="co-modal-label" htmlFor={`co-reason-${orderId}`}>
              Reason for cancellation <span className="co-modal-optional">(optional)</span>
            </label>
            <textarea
              id={`co-reason-${orderId}`}
              className="co-modal-textarea"
              value={reason}
              onChange={(e) => setReason(e.target.value.slice(0, 500))}
              placeholder="e.g. Ordered by mistake, no longer needed"
              rows={3}
              disabled={loading}
            />

            {error && <div className="co-modal-error">{error}</div>}

            <div className="co-modal-actions">
              <button
                type="button"
                className="co-modal-btn co-modal-btn--keep"
                onClick={() => setShowModal(false)}
                disabled={loading}
              >
                Keep Order
              </button>
              <button
                type="button"
                className="co-modal-btn co-modal-btn--cancel"
                onClick={handleConfirm}
                disabled={loading}
              >
                {loading ? 'Cancelling…' : 'Yes, Cancel Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CancelOrderButton;
