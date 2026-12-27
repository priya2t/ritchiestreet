import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../api/Layout';

const sections = [
  {
    id: 1, icon: '/images/edit.webp', title: 'Order Cancellation Window',
    content: [
      'Customers may request cancellation of an order within 12 hours of successful order placement.',
      'The 12-hour window is calculated from the server-side order creation time recorded when your order was successfully placed.',
      'Cancellation requests submitted after 12 hours are not available under the standard cancellation policy. Such requests may be reviewed on a case-by-case basis at our discretion and do not create an automatic right to cancellation.'
    ]
  },
  {
    id: 2, icon: '/images/warning.webp', title: 'Cancellation Eligibility & Restrictions',
    content: [
      'Standard cancellation is available only for orders that have not yet been dispatched.',
      'Orders that have already been dispatched, shipped or delivered cannot be cancelled through the standard cancellation process.',
      'Orders that are already being processed for fulfilment may not be eligible for cancellation, subject to their current status.',
      'Once a cancellation request is confirmed and the order status is updated to Cancelled, the cancellation is final and cannot be reversed.'
    ]
  },
  {
    id: 3, icon: '/images/chat.webp', title: 'How to Request a Cancellation',
    content: [
      'To request cancellation of an eligible order:',
      '1. Sign in to your RitchieStreet account.',
      '2. Open the Orders section under My Account.',
      '3. Select the eligible order and choose Cancel Order.',
      '4. Provide a cancellation reason, if prompted, and confirm the request.',
      'Alternatively, contact Customer Support with your order number within the 12-hour window. Cancellation requests received after the window closes may not be accepted.',
      'You will receive a cancellation confirmation once the request is successfully processed.'
    ]
  },
  {
    id: 4, icon: '/images/cart.webp', title: 'Replacement Policy & Consumer Rights',
    content: [
      'This Cancellation Policy applies only to cancelling an order before it is dispatched.',
      'Damaged, defective, incorrect, missing-component or undelivered products received after delivery are not handled under this cancellation policy. They remain subject to the applicable Replacement Policy and your statutory consumer rights.',
      'Nothing in this policy limits any rights available to you under applicable consumer protection laws.'
    ]
  },
  {
    id: 5, icon: '/images/security1.webp', title: 'Refunds for Prepaid Orders',
    content: [
      'For orders paid in advance, any approved refund will be processed through the applicable refund process and the original payment method, subject to the terms of that process and applicable law.',
      'Cash on Delivery orders cancelled before dispatch do not require a refund.',
      'Refund timelines and methods depend on the payment method used and the processing timelines of the respective payment provider.'
    ]
  },
  {
    id: 6, icon: '/images/link.webp', title: 'Policy Updates',
    content: [
      'RitchieStreet reserves the right to update this Cancellation Policy when necessary. Any changes will be published on our website.',
      'By placing an order through RitchieStreet, customers acknowledge that they have read and understood this Cancellation Policy, subject always to their rights under applicable law.',
      'RitchieStreet – You Ask. We Source.'
    ]
  },
  {
    id: 7, icon: '/images/chat.webp', title: 'Customer Support & Grievance Contact',
    content: [
      'For cancellation requests and order-related assistance, contact RitchieStreet Customer Support.',
      'Customer Support / Grievance Contact: info@ritchiestreet.co.in | +91 86675 07040 (Phone / WhatsApp).',
      'Registered Address: F1 Teknosolutionss, Mangadu Rd, Paraniputhur, Chennai, Tamil Nadu 600122.',
      'Website: www.ritchiestreet.co.in'
    ],
    contacts: [
      { type: 'email', label: 'info@ritchiestreet.co.in', href: 'mailto:info@ritchiestreet.co.in' },
      { type: 'phone', label: '+91 86675 07040', href: 'tel:+91 86675 07040' }
    ]
  }
];

const CancellationPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(`cancellation-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  return (
    <Layout
      title="Cancellation Policy | RitchieStreet"
      description="Read RitchieStreet's Cancellation Policy — orders can be cancelled within 12 hours of placement. Dispatched orders cannot be cancelled; damaged or defective products are covered by the Replacement Policy."
    >
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .cancellation-section-card { animation: fadeInUp 0.5s ease forwards; }
        .cancellation-toc-link:hover { color: #f15b29 !important; background: #fff7ed !important; }
        .cancellation-section-card:hover { border-left-color: #f15b29 !important; box-shadow: 0 8px 32px rgba(241,91,41,0.1) !important; }
        .cancellation-contact-btn:hover { background: #f15b29 !important; color: #fff !important; transform: translateY(-2px); }
        @media (max-width: 900px) {
          .cancellation-layout { flex-direction: column !important; }
          .cancellation-toc { width: 100% !important; position: static !important; }
        }
      `}</style>

      {/* Hero Banner */}
      <section className="policy-hero" style={{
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
            Legal
          </span>
          <h1 style={{
            fontSize: '44px', fontWeight: '800', color: '#ffffff',
            margin: '0 0 16px 0', lineHeight: '1.2'
          }}>
            Order <span style={{ color: '#f15b29' }}>Cancellation</span> Policy
          </h1>
          <p style={{ fontSize: '17px', color: '#94a3b8', margin: '0 0 24px 0', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
            Cancel eligible orders within 12 hours of placement. Please read this policy carefully before placing an order.
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.08)', borderRadius: '10px',
            padding: '10px 20px', fontSize: '13px', color: '#94a3b8'
          }}>
            🔢 {sections.length} sections
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div style={{
        backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0',
        padding: '12px 20px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '8px', fontSize: '14px', color: '#64748b' }}>
          <Link to="/" style={{ color: '#f15b29', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
          <span>›</span>
          <span style={{ color: '#111827', fontWeight: '500' }}>Cancellation Policy</span>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 60px 20px' }}>
        <div className="cancellation-layout" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>

          {/* Table of Contents Sidebar */}
          <div className="cancellation-toc" style={{
            width: '280px', flexShrink: 0,
            position: 'sticky', top: '100px',
            backgroundColor: '#ffffff', borderRadius: '20px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            padding: '24px', border: '1px solid #e2e8f0'
          }}>
            <h3 style={{
              fontSize: '14px', fontWeight: '700', color: '#111827',
              textTransform: 'uppercase', letterSpacing: '1px',
              margin: '0 0 16px 0', paddingBottom: '12px',
              borderBottom: '2px solid #f15b29', display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              <img src='/images/edit.webp' alt="" /> Quick Navigation
            </h3>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {sections.map(s => (
                <button
                  key={s.id}
                  className="cancellation-toc-link"
                  onClick={() => scrollToSection(s.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '8px 12px', borderRadius: '8px',
                    border: 'none', cursor: 'pointer', textAlign: 'left', width: '100%',
                    fontSize: '13px', fontWeight: activeSection === s.id ? '700' : '500',
                    color: activeSection === s.id ? '#f15b29' : '#64748b',
                    background: activeSection === s.id ? '#fff7ed' : 'transparent',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{
                    minWidth: '22px', height: '22px', borderRadius: '6px',
                    background: activeSection === s.id ? '#f15b29' : '#f1f5f9',
                    color: activeSection === s.id ? '#fff' : '#64748b',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '11px', fontWeight: '700'
                  }}>{s.id}</span>
                  {s.title}
                </button>
              ))}
            </nav>
          </div>

          {/* Content Area */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Intro alert */}
            <div style={{
              backgroundColor: '#fff7ed', border: '1px solid #fed7aa',
              borderRadius: '16px', padding: '20px 24px',
              marginBottom: '32px', display: 'flex', alignItems: 'flex-start', gap: '14px'
            }}>
              <span style={{ fontSize: '24px', flexShrink: 0 }}><img src='/images/warning.webp' alt="" /></span>
              <div>
                <p style={{ fontSize: '14px', color: '#9a3412', margin: 0, lineHeight: '1.7' }}>
                  <strong>Important:</strong> Orders can be cancelled within 12 hours of successful placement. Dispatched orders cannot be cancelled. Please read this Cancellation Policy carefully before placing an order.
                </p>
              </div>
            </div>

            {/* Policy Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {sections.map((section, idx) => (
                <div
                  key={section.id}
                  id={`cancellation-${section.id}`}
                  className="cancellation-section-card"
                  style={{
                    backgroundColor: '#ffffff', borderRadius: '16px',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                    border: '1px solid #e2e8f0',
                    borderLeft: '4px solid #e2e8f0',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    animationDelay: `${idx * 0.04}s`
                  }}
                >
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    style={{
                      width: '100%', padding: '20px 24px',
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      background: 'none', border: 'none', cursor: 'pointer',
                      textAlign: 'left', gap: '16px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #fff7ed, #ffe4cc)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px'
                      }}>
                        <img src={section.icon} alt={section.title} style={{ width: '28px', height: '28px', objectFit: 'contain' }} />
                      </div>
                      <div>
                        <span style={{
                          fontSize: '12px', fontWeight: '600', color: '#f15b29',
                          textTransform: 'uppercase', letterSpacing: '0.5px'
                        }}>
                          Section {section.id}
                        </span>
                        <h3 style={{
                          fontSize: '17px', fontWeight: '700', color: '#111827',
                          margin: '2px 0 0 0'
                        }}>
                          {section.title}
                        </h3>
                      </div>
                    </div>
                    <span style={{
                      fontSize: '20px', color: '#94a3b8', flexShrink: 0,
                      transform: openSections[section.id] ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.3s ease'
                    }}>
                      ⌄
                    </span>
                  </button>

                  {/* Section Content */}
                  {openSections[section.id] !== false && (
                    <div style={{
                      padding: '0 24px 24px 24px',
                      borderTop: '1px solid #f1f5f9'
                    }}>
                      <div style={{ paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {section.content.map((para, i) => (
                          <p key={i} style={{
                            fontSize: '15px', color: '#475569', lineHeight: '1.8', margin: 0
                          }}>
                            {para}
                          </p>
                        ))}
                        {section.contacts && (
                          <div style={{ display: 'flex', gap: '12px', marginTop: '8px', flexWrap: 'wrap' }}>
                            {section.contacts.map((c, i) => (
                              <a
                                key={i}
                                href={c.href}
                                className="cancellation-contact-btn"
                                style={{
                                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                                  padding: '10px 20px', borderRadius: '8px',
                                  border: '1px solid #f15b29', color: '#f15b29',
                                  background: '#fff', fontWeight: '600', fontSize: '14px',
                                  textDecoration: 'none', transition: 'all 0.3s ease'
                                }}
                              >
                                {c.type === 'email' ? '✉️' : '📞'} {c.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer Box */}
            <div style={{
              marginTop: '40px', background: 'linear-gradient(135deg, #0f172a, #1e293b)',
              borderRadius: '20px', padding: '40px 32px', textAlign: 'center',
              position: 'relative', overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'radial-gradient(circle at 50% 50%, rgba(241,91,41,0.1) 0%, transparent 70%)',
                pointerEvents: 'none'
              }} />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', margin: '0 0 12px 0' }}>
                  Need to Cancel an Order?
                </h3>
                <p style={{ fontSize: '15px', color: '#94a3b8', margin: '0 0 28px 0', lineHeight: '1.7', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Eligible orders can be cancelled within 12 hours of placement. Contact our customer support team with your order number for assistance.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/contact" style={{
                    padding: '12px 28px', backgroundColor: '#f15b29', color: '#fff',
                    borderRadius: '10px', textDecoration: 'none', fontSize: '14px',
                    fontWeight: '600', display: 'inline-block', transition: 'all 0.3s ease'
                  }}>
                    Contact Us
                  </Link>
                  <Link to="/replacement-policy" style={{
                    padding: '12px 28px', backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#ffffff', borderRadius: '10px', textDecoration: 'none',
                    fontSize: '14px', fontWeight: '600', display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.2)', transition: 'all 0.3s ease'
                  }}>
                    Replacement Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      </div>
    </Layout>
  );
};

export default CancellationPolicy;
