import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../api/Layout';

const sections = [
  {
    id: 1, icon: '/images/warning.webp', title: 'No General Return Policy',
    content: [
      'RitchieStreet does not offer a general product return facility. Products purchased through RitchieStreet cannot be returned for reasons such as:',
      '• Change of mind.',
      '• Personal preference.',
      '• Ordering the wrong product by mistake.',
      '• No longer requiring the purchased product.',
      '• Selecting an incorrect specification when the correct product was supplied as ordered.',
      'We provide replacements for eligible cases as outlined below.'
    ]
  },
  {
    id: 2, icon: '/images/cart.webp', title: 'Eligible Replacement Conditions',
    content: [
      'Customers may request a replacement in the following circumstances:',
      'A. Damaged Product — If the product is received in physically damaged condition during transportation.',
      'B. Defective Product — If the product is found to be defective or non-functional upon delivery.',
      'C. Wrong Product Delivered — If the product delivered differs from the product ordered.',
      'D. Missing Accessories or Components — If essential accessories, components or items mentioned in the product description are missing from the package.',
      'E. Product Description Mismatch — If the delivered product materially differs from the specifications, features or description provided on our website.',
      'All replacement requests are subject to verification and applicable consumer rights.'
    ]
  },
  {
    id: 3, icon: '/images/edit.webp', title: 'Replacement Request Procedure',
    content: [
      'Customers requesting a replacement should:',
      '1. Contact RitchieStreet customer support.',
      '2. Provide the original order ID.',
      '3. Explain the reason for the replacement request.',
      '4. Share photographs or videos showing the issue, wherever available.',
      '5. Provide the product serial number, if applicable.',
      'We recommend reporting visible damage, incorrect deliveries or missing items within 48 hours of delivery. This helps us investigate and resolve the issue quickly.',
      'This notification period does not remove any rights available under applicable law or manufacturer warranty.'
    ]
  },
  {
    id: 4, icon: '/images/cart.webp', title: 'Product Condition Requirements',
    content: [
      'Where reasonably possible, customers should retain:',
      '• Original product packaging.',
      '• All accessories and supplied components.',
      '• User manuals and warranty cards.',
      '• Original invoice.',
      '• Serial number and product identification labels.',
      'Products will be inspected to verify the reported issue.',
      'Replacement may be declined where inspection establishes that the damage resulted from misuse, accidental damage, unauthorised repairs, tampering or improper handling after delivery, subject to applicable consumer rights and warranty terms.'
    ]
  },
  {
    id: 5, icon: '/images/data-recovery.webp', title: 'Replacement Process',
    content: [
      'Once a replacement request is received:',
      '1. Our team reviews the request.',
      '2. The product issue is verified.',
      '3. The product may be collected for inspection, where required.',
      '4. An eligible replacement is arranged, subject to product availability.',
      'Replacement requests are normally reviewed within 3 working days and resolved within 7 working days of the request being confirmed.',
      'Where the same product is unavailable, we will discuss an appropriate alternative with the customer.',
      'Where replacement cannot be provided or a refund is required under applicable law, the appropriate remedy will be offered.'
    ]
  },
  {
    id: 6, icon: '/images/location.webp', title: 'Shipping and Pickup',
    content: [
      'For verified cases involving incorrect delivery, transit damage or eligible product defects, RitchieStreet will coordinate the replacement process.',
      'Customers will be informed about any applicable pickup or shipping arrangements before the process is completed.',
      'Customers will not be charged replacement shipping costs for verified errors attributable to RitchieStreet.'
    ]
  },
  {
    id: 7, icon: '/images/security1.webp', title: 'Manufacturer Warranty',
    content: [
      'Some products carry manufacturer warranties.',
      'After the applicable replacement period, or where the issue falls under manufacturer warranty, customers may need to approach the authorised manufacturer service centre.',
      'Warranty coverage, duration and service conditions depend on the respective manufacturer.',
      'RitchieStreet will provide reasonable assistance with warranty-related enquiries.'
    ]
  },
  {
    id: 8, icon: '/images/warning.webp', title: 'Non-Eligible Replacement Requests',
    content: [
      'Replacement requests may not be accepted in circumstances including:',
      '• Damage caused by the customer after delivery.',
      '• Products damaged due to improper usage.',
      '• Physical damage caused by accidents or mishandling after delivery.',
      '• Products altered or repaired by unauthorised technicians.',
      '• Claims involving incorrect product selection where the correct product was delivered.',
      'These conditions remain subject to applicable consumer protection laws and warranty obligations.'
    ]
  },
  {
    id: 9, icon: '/images/link.webp', title: 'Refund Policy',
    content: [
      'RitchieStreet does not provide voluntary refunds for change-of-mind returns or personal-preference returns.',
      'However, this policy does not exclude refunds or other remedies where required under applicable consumer protection laws, including cases involving defective, deficient, spurious or incorrectly supplied products where a replacement or other remedy is appropriate.',
      'Any approved refund will be processed through the applicable payment method or as otherwise required by law.'
    ]
  },
  {
    id: 10, icon: '/images/chat.webp', title: 'Customer Support & Grievance Contact',
    content: [
      'For replacement requests and product-related assistance, contact RitchieStreet Customer Support.',
      'Customer Support / Grievance Contact: info@ritchiestreet.co.in | +91 86675 07040 (Phone / WhatsApp).',
      'Registered Address: F1 Teknosolutionss, Mangadu Rd, Paraniputhur, Chennai, Tamil Nadu 600122.',
      'Website: www.ritchiestreet.co.in'
    ],
    contacts: [
      { type: 'email', label: 'info@ritchiestreet.co.in', href: 'mailto:info@ritchiestreet.co.in' },
      { type: 'phone', label: '+91 86675 07040', href: 'tel:+91 86675 07040' }
    ]
  },
  {
    id: 11, icon: '/images/edit.webp', title: 'Policy Updates',
    content: [
      'RitchieStreet reserves the right to update this Replacement Policy when necessary. Any changes will be published on our website.',
      'By placing an order through RitchieStreet, customers acknowledge that they have read and understood this Replacement Policy, subject always to their rights under applicable law.',
      'RitchieStreet – You Ask. We Source.'
    ]
  }
];

const ReplacementPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(`replacement-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  return (
    <Layout
      title="Product Replacement Policy | RitchieStreet"
      description="Read RitchieStreet's Product Replacement Policy — eligible replacement conditions for damaged, defective or incorrectly delivered products, the request procedure, condition requirements, shipping, warranty and refund terms."
    >
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .replacement-section-card { animation: fadeInUp 0.5s ease forwards; }
        .replacement-toc-link:hover { color: #f15b29 !important; background: #fff7ed !important; }
        .replacement-section-card:hover { border-left-color: #f15b29 !important; box-shadow: 0 8px 32px rgba(241,91,41,0.1) !important; }
        .replacement-contact-btn:hover { background: #f15b29 !important; color: #fff !important; transform: translateY(-2px); }
        @media (max-width: 900px) {
          .replacement-layout { flex-direction: column !important; }
          .replacement-toc { width: 100% !important; position: static !important; }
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
            Product Replacement <span style={{ color: '#f15b29' }}>Policy</span>
          </h1>
          <p style={{ fontSize: '17px', color: '#94a3b8', margin: '0 0 24px 0', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
            RitchieStreet – Electronics | Computers | Accessories. Please read this policy carefully before placing an order.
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
          <span style={{ color: '#111827', fontWeight: '500' }}>Product Replacement Policy</span>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 60px 20px' }}>
        <div className="replacement-layout" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>

          {/* Table of Contents Sidebar */}
          <div className="replacement-toc" style={{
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
                  className="replacement-toc-link"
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
                  <strong>Important:</strong> At RitchieStreet, we are committed to providing quality products and a satisfactory shopping experience. Please read this Product Replacement Policy carefully before placing an order.
                </p>
              </div>
            </div>

            {/* Policy Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {sections.map((section, idx) => (
                <div
                  key={section.id}
                  id={`replacement-${section.id}`}
                  className="replacement-section-card"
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
                                className="replacement-contact-btn"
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
                  Need a Replacement?
                </h3>
                <p style={{ fontSize: '15px', color: '#94a3b8', margin: '0 0 28px 0', lineHeight: '1.7', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
                  If your product is damaged, defective or incorrect, contact our customer support team with your order ID and we will guide you through the replacement process.
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/contact" style={{
                    padding: '12px 28px', backgroundColor: '#f15b29', color: '#fff',
                    borderRadius: '10px', textDecoration: 'none', fontSize: '14px',
                    fontWeight: '600', display: 'inline-block', transition: 'all 0.3s ease'
                  }}>
                    Contact Us
                  </Link>
                  <Link to="/terms" style={{
                    padding: '12px 28px', backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#ffffff', borderRadius: '10px', textDecoration: 'none',
                    fontSize: '14px', fontWeight: '600', display: 'inline-block',
                    border: '1px solid rgba(255,255,255,0.2)', transition: 'all 0.3s ease'
                  }}>
                    Terms & Conditions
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

export default ReplacementPolicy;
