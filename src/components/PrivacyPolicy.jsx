import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../api/Layout';

const sections = [
  {
    id: 1, icon: '/images/wavehand.webp', title: 'Introduction',
    content: [
      'We are committed to protecting your privacy. Our Privacy Policy outlines how we collect, use, and safeguard your personal information.',
      'This Privacy Policy applies to ritchiestreet.co.in, operated by F1techno. By using our website and services, you agree to the practices described in this policy.'
    ]
  },
  {
    id: 2, icon: '/images/male.webp', title: 'Account & Registration Information',
    content: [
      'To access certain features and make purchases on our website, you may create a customer account. During registration and checkout we collect your email address or mobile number, account password, and billing/shipping profile details such as your name, company, address, city, state, postcode and phone number.',
      'You are responsible for maintaining the confidentiality of your account information and password.'
    ]
  },
  {
    id: 3, icon: '/images/cart.webp', title: 'Order & Contact Information',
    content: [
      'When you place an order, we collect the contact and delivery information needed to process it, including your name, email address, phone number and billing/shipping addresses.',
      'Orders are processed promptly, and you will receive confirmation via email once your order is placed.'
    ]
  },
  {
    id: 4, icon: '/images/privacy.webp', title: 'Payment Information',
    content: [
      'Payments on ritchiestreet.co.in are processed through third-party payment providers, including UPI. Your payment instrument details are handled by the payment provider.',
      'For service engineer subscriptions, payment verification may involve the UPI transaction ID (UTR) and an optional payment screenshot that you submit during registration.'
    ]
  },
  {
    id: 5, icon: '/images/edit.webp', title: 'Service Booking Information',
    content: [
      'When you book a service through our website, we collect your name, phone number, email address, the type of service requested, product details, the service address, your preferred visit date and any additional message you provide.',
      'This information is used to arrange your service visit and connect you with a suitable local service professional.'
    ]
  },
  {
    id: 6, icon: '/images/security1.webp', title: 'Service Engineer Applications',
    content: [
      'Engineers registering for the RitchieStreet service network provide their name, phone number, email address, city, pincode, years of experience, specialization, full address and an ID proof document for verification, along with subscription payment details such as the UPI transaction ID and an optional payment screenshot.',
      'This information is used to verify and onboard service professionals and to operate the service network.'
    ]
  },
  {
    id: 7, icon: '/images/location.webp', title: 'Location Information',
    content: [
      'We collect location information that you provide directly, such as your billing/shipping addresses and the service address for bookings, and the city and pincode supplied in engineer applications.',
      'Our website does not request access to your device GPS or location permissions.'
    ]
  },
  {
    id: 8, icon: '/images/bulb.webp', title: 'Cookies & Browser Storage',
    content: [
      'Our website uses a secure, random visitor cookie to count site visitors once every 24 hours. This cookie stores no phone number, email, IP address or other personal information.',
      'We also use your browser\u2019s local and session storage for site features such as keeping items in your cart, maintaining your sign-in session, and remembering preferences like your chosen destination on the welcome page.',
      'Third-party services integrated with the website (for example, payment or marketing providers) may set their own cookies in accordance with their own policies.'
    ]
  },
  {
    id: 9, icon: '/images/link.webp', title: 'How We Share Your Information',
    content: [
      'We share your information only as needed to provide the services you request: service booking details are shared with local service professionals so they can respond to your enquiry, payment information is processed by our payment providers, and order and account data is stored on our website platform.',
      'Our website may contain links to third-party websites. We are not responsible for the content or privacy practices of these websites.'
    ]
  },
  {
    id: 10, icon: '/images/lock.webp', title: 'Data Security, Retention & Deletion',
    content: [
      'We take reasonable measures to protect the personal information you share with us. Access to your customer account is protected by your login credentials; please keep your password confidential.',
      'We retain personal information for as long as needed to provide our services, maintain order and service records, and meet legal or accounting requirements. To request correction or deletion of your personal information, please contact our customer service team using the details below.'
    ]
  },
  {
    id: 11, icon: '/images/data-recovery.webp', title: 'Your Privacy Rights',
    content: [
      'You may contact us at any time to ask questions about the personal information we hold about you, to request corrections to inaccurate details, or to request deletion of your information where applicable.',
      'Most of your account and address details can also be viewed and updated from your My Account page after signing in.'
    ]
  },
  {
    id: 12, icon: '/images/edit.webp', title: 'Changes to This Policy',
    content: [
      'We may update this Privacy Policy from time to time. Any changes will be posted on this page, so please review it periodically.'
    ]
  },
  {
    id: 13, icon: '/images/chat.webp', title: 'Contact Us',
    content: [
      'If you have any questions, concerns or requests regarding this Privacy Policy or your personal information, please contact our customer service team.',
      'Our official address for communication and correspondence is "F1 Teknosolutionss, Mangadu Rd, Paraniputhur, Chennai, Tamil Nadu 600122".'
    ],
    contacts: [
      { type: 'email', label: 'customercare@ritchiestreet.co.in', href: 'mailto:customercare@ritchiestreet.co.in' },
      { type: 'phone', label: '+91 86675 07040', href: 'tel:+91 86675 07040' }
    ]
  }
];

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [openSections, setOpenSections] = useState({});

  const toggleSection = (id) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(`privacy-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(id);
  };

  return (
    <Layout
      title="Privacy Policy | RitchieStreet"
      description="Learn how RitchieStreet collects, uses, protects and retains your personal data — including account, order, service booking, payment, location and cookie practices — and how to contact us about your privacy rights."
    >
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc' }}>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .privacy-section-card { animation: fadeInUp 0.5s ease forwards; }
        .privacy-toc-link:hover { color: #f15b29 !important; background: #fff7ed !important; }
        .privacy-section-card:hover { border-left-color: #f15b29 !important; box-shadow: 0 8px 32px rgba(241,91,41,0.1) !important; }
        .privacy-contact-btn:hover { background: #f15b29 !important; color: #fff !important; transform: translateY(-2px); }
        @media (max-width: 900px) {
          .privacy-layout { flex-direction: column !important; }
          .privacy-toc { width: 100% !important; position: static !important; }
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
            Privacy <span style={{ color: '#f15b29' }}>Policy</span>
          </h1>
          <p style={{ fontSize: '17px', color: '#94a3b8', margin: '0 0 24px 0', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
            How we collect, use and protect your personal information on RitchieStreet.
          </p>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.08)', borderRadius: '10px',
            padding: '10px 20px', fontSize: '13px', color: '#94a3b8'
          }}>
            📅 Last updated: December 2025 &nbsp;|&nbsp; 🔢 {sections.length} sections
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
          <span style={{ color: '#111827', fontWeight: '500' }}>Privacy Policy</span>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '40px 20px 60px 20px' }}>
        <div className="privacy-layout" style={{ display: 'flex', gap: '40px', alignItems: 'flex-start' }}>

          {/* Table of Contents Sidebar */}
          <div className="privacy-toc" style={{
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
              <img src='/images/edit.webp'/> Quick Navigation
            </h3>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {sections.map(s => (
                <button
                  key={s.id}
                  className="privacy-toc-link"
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
              <span style={{ fontSize: '24px', flexShrink: 0 }}><img src='/images/warning.webp'/></span>
              <div>
                <p style={{ fontSize: '14px', color: '#9a3412', margin: 0, lineHeight: '1.7' }}>
                  <strong>Important:</strong> By accessing and using <a href="https://ritchiestreet.co.in" style={{ color: '#f15b29' }}>ritchiestreet.co.in</a>, you acknowledge the privacy practices described in this policy. If you disagree with any part, please discontinue use of our services and contact us with your concerns.
                </p>
              </div>
            </div>

            {/* Privacy Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {sections.map((section, idx) => (
                <div
                  key={section.id}
                  id={`privacy-${section.id}`}
                  className="privacy-section-card"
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
                                className="privacy-contact-btn"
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
                <div style={{ fontSize: '48px', marginBottom: '16px' }}><img src='/images/privacy.webp' /></div>
                <h3 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', margin: '0 0 12px 0' }}>
                  Your Privacy Matters to Us
                </h3>
                <p style={{ fontSize: '15px', color: '#94a3b8', margin: '0 0 28px 0', lineHeight: '1.7', maxWidth: '520px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Questions about how <a href="https://ritchiestreet.co.in" style={{ color: '#f15b29' }}>ritchiestreet.co.in</a> handles your personal information? Reach out to our customer service team — we are happy to help.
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

export default PrivacyPolicy;
