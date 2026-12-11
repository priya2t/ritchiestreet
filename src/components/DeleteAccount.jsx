import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../api/Layout';
import { submitAccountDeletion } from '../api/wordpress';

const DeleteAccount = () => {
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const cleaned = mobile.replace(/\D/g, '');
    if (!/^[0-9]{10}$/.test(cleaned)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await submitAccountDeletion({
        mobile: cleaned,
        name: name.trim(),
        reason: reason.trim()
      });
      setResult(response);
    } catch (err) {
      const message = err.response?.data?.message || 'Could not submit your request. Please try again later.';
      setError(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout
      title="Request Account Deletion | RitchieStreet"
      description="Request permanent deletion of your RitchieStreet account and associated personal information. Requests are reviewed and processed by our team after verification."
    >
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .delreq-card { animation: fadeInUp 0.5s ease forwards; }
        .delreq-input:focus { border-color: #f15b29 !important; outline: none; box-shadow: 0 0 0 3px rgba(241,91,41,0.12); }
        .delreq-submit:hover:not(:disabled) { background: #d94d1d !important; transform: translateY(-1px); }
        .delreq-submit:disabled { opacity: 0.7; cursor: not-allowed; }
        @media (max-width: 640px) {
          .delreq-hero h1 { font-size: 32px !important; }
          .delreq-wrap { padding: 24px 16px 60px !important; }
        }
      `}</style>

      {/* Hero Banner */}
      <section className="delreq-hero" style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #111827 100%)',
        padding: '60px 20px',
        position: 'relative',
        overflow: 'hidden',
        textAlign: 'center'
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at 50% 80%, rgba(241,91,41,0.12) 0%, transparent 60%)',
          pointerEvents: 'none'
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block', background: 'rgba(241,91,41,0.2)', color: '#f15b29',
            padding: '6px 18px', borderRadius: '20px', fontSize: '13px',
            fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '16px'
          }}>
            Privacy
          </span>
          <h1 style={{
            fontSize: '44px', fontWeight: '800', color: '#ffffff',
            margin: '0 0 16px 0', lineHeight: '1.2'
          }}>
            Request Account <span style={{ color: '#f15b29' }}>Deletion</span>
          </h1>
          <p style={{ fontSize: '17px', color: '#94a3b8', margin: '0 auto', maxWidth: '560px' }}>
            Ask us to permanently delete your RitchieStreet account and associated personal information.
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <div style={{ maxWidth: '860px', margin: '0 auto', padding: '20px 20px 0' }}>
        <div style={{ fontSize: '14px', color: '#64748b' }}>
          <Link to="/" style={{ color: '#f15b29', textDecoration: 'none' }}>Home</Link>
          <span style={{ margin: '0 8px' }}>/</span>
          <span>Account Deletion</span>
        </div>
      </div>

      <div className="delreq-wrap" style={{ maxWidth: '860px', margin: '0 auto', padding: '32px 20px 80px' }}>

        {/* How it works */}
        <div className="delreq-card" style={{
          background: '#ffffff', borderRadius: '16px', padding: '32px',
          marginBottom: '24px', border: '1px solid #e2e8f0',
          borderLeft: '4px solid #f15b29', boxShadow: '0 4px 20px rgba(15,23,42,0.06)'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: '0 0 14px 0' }}>
            How account deletion works
          </h2>
          <ul style={{ margin: 0, paddingLeft: '20px', color: '#475569', fontSize: '15px', lineHeight: '1.9' }}>
            <li>Submitting this form creates a <strong>deletion request</strong> — your account is not deleted automatically.</li>
            <li>Our team reviews every request and <strong>may contact you on your registered mobile number to verify</strong> it before processing.</li>
            <li>Once verified, your account and associated personal information will be <strong>permanently deleted where legally permitted</strong>.</li>
            <li>Certain transaction, invoice and accounting records may need to be <strong>retained where required by law</strong>.</li>
            <li>Account deletion is permanent and cannot be undone. Active orders should be completed or cancelled before deletion.</li>
          </ul>
        </div>

        {result ? (
          /* Confirmation */
          <div className="delreq-card" style={{
            background: '#ffffff', borderRadius: '16px', padding: '40px 32px',
            border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(15,23,42,0.06)',
            textAlign: 'center'
          }}>
            <div style={{
              width: '72px', height: '72px', margin: '0 auto 20px', borderRadius: '50%',
              background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a', margin: '0 0 10px 0' }}>
              Request Received
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', margin: '0 0 8px 0' }}>
              Your account deletion request has been submitted and is now <strong>pending review</strong>.
            </p>
            <p style={{ fontSize: '15px', color: '#475569', margin: '0 0 20px 0' }}>
              Request ID: <strong style={{ color: '#0f172a' }}>#{result.request_id}</strong> — please note it for reference.
            </p>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              We may contact you on your registered mobile number to verify your request.
              For questions, write to <a href="mailto:customercare@ritchiestreet.co.in" style={{ color: '#f15b29' }}>customercare@ritchiestreet.co.in</a> or call <a href="tel:+918667507040" style={{ color: '#f15b29' }}>+91 86675 07040</a>.
            </p>
          </div>
        ) : (
          /* Request form */
          <div className="delreq-card" style={{
            background: '#ffffff', borderRadius: '16px', padding: '32px',
            border: '1px solid #e2e8f0', boxShadow: '0 4px 20px rgba(15,23,42,0.06)'
          }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#0f172a', margin: '0 0 6px 0' }}>
              Deletion request form
            </h2>
            <p style={{ fontSize: '14px', color: '#64748b', margin: '0 0 24px 0' }}>
              Enter the mobile number registered with your RitchieStreet account.
            </p>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '18px' }}>
                <label htmlFor="delreq-mobile" style={{
                  display: 'block', fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '8px'
                }}>
                  Registered Mobile Number <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  id="delreq-mobile"
                  className="delreq-input"
                  type="tel"
                  inputMode="numeric"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="e.g. 9876543210"
                  required
                  style={{
                    width: '100%', padding: '14px 16px', fontSize: '15px',
                    border: '1px solid #cbd5e1', borderRadius: '10px',
                    boxSizing: 'border-box', transition: 'border-color 0.2s, box-shadow 0.2s'
                  }}
                />
              </div>

              <div style={{ marginBottom: '18px' }}>
                <label htmlFor="delreq-name" style={{
                  display: 'block', fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '8px'
                }}>
                  Customer Name <span style={{ color: '#94a3b8', fontWeight: '400' }}>(optional)</span>
                </label>
                <input
                  id="delreq-name"
                  className="delreq-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 191))}
                  placeholder="Your name"
                  style={{
                    width: '100%', padding: '14px 16px', fontSize: '15px',
                    border: '1px solid #cbd5e1', borderRadius: '10px',
                    boxSizing: 'border-box', transition: 'border-color 0.2s, box-shadow 0.2s'
                  }}
                />
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label htmlFor="delreq-reason" style={{
                  display: 'block', fontSize: '14px', fontWeight: '600', color: '#0f172a', marginBottom: '8px'
                }}>
                  Reason for Deletion <span style={{ color: '#94a3b8', fontWeight: '400' }}>(optional)</span>
                </label>
                <textarea
                  id="delreq-reason"
                  className="delreq-input"
                  value={reason}
                  onChange={(e) => setReason(e.target.value.slice(0, 2000))}
                  placeholder="Tell us briefly why you want your account deleted"
                  rows={4}
                  style={{
                    width: '100%', padding: '14px 16px', fontSize: '15px',
                    border: '1px solid #cbd5e1', borderRadius: '10px',
                    boxSizing: 'border-box', resize: 'vertical',
                    transition: 'border-color 0.2s, box-shadow 0.2s', fontFamily: 'inherit'
                  }}
                />
              </div>

              {error && (
                <div style={{
                  background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c',
                  padding: '12px 16px', borderRadius: '10px', fontSize: '14px', marginBottom: '18px'
                }}>
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="delreq-submit"
                disabled={submitting}
                style={{
                  width: '100%', padding: '16px', fontSize: '16px', fontWeight: '700',
                  color: '#ffffff', background: '#f15b29', border: 'none',
                  borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s'
                }}
              >
                {submitting ? 'Submitting…' : 'Submit Request'}
              </button>

              <p style={{ fontSize: '13px', color: '#94a3b8', margin: '16px 0 0 0', textAlign: 'center' }}>
                By submitting, you confirm this is your account and you understand deletion is permanent.
              </p>
            </form>
          </div>
        )}

        {/* Contact card */}
        <div className="delreq-card" style={{
          background: '#ffffff', borderRadius: '16px', padding: '24px 32px',
          marginTop: '24px', border: '1px solid #e2e8f0',
          display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center',
          justifyContent: 'space-between', boxShadow: '0 4px 20px rgba(15,23,42,0.06)'
        }}>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: '0 0 4px 0' }}>
              Prefer to contact us directly?
            </h3>
            <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>
              You can also request deletion through our customer care team.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a href="mailto:customercare@ritchiestreet.co.in" style={{
              padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
              color: '#f15b29', border: '1px solid #f15b29', textDecoration: 'none'
            }}>
              customercare@ritchiestreet.co.in
            </a>
            <a href="tel:+918667507040" style={{
              padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
              color: '#0f172a', border: '1px solid #cbd5e1', textDecoration: 'none'
            }}>
              +91 86675 07040
            </a>
          </div>
        </div>

      </div>
    </div>
    </Layout>
  );
};

export default DeleteAccount;
