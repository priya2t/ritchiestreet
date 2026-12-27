import React from 'react';

const StatsCard = ({ icon, label, value, color = '#f15b29', mobile = false }) => {
  const isImagePath = typeof icon === 'string' && (icon.startsWith('/') || icon.startsWith('http'));

  const renderIcon = (size) => isImagePath
    ? <img src={icon} alt={label} style={{ width: size, height: size, objectFit: 'contain' }} />
    : <span style={{ fontSize: size }}>{icon}</span>;

  // Compact card for the native app
  if (mobile) {
    return (
      <div className="ma-stat-card">
        <div className="ma-stat-icon" style={{ backgroundColor: `${color}15` }}>
          {renderIcon('18px')}
        </div>
        <div className="ma-stat-info">
          <span className="ma-stat-value">{value}</span>
          <span className="ma-stat-label">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
      padding: '24px',
      transition: 'all 0.3s ease',
      border: '1px solid #e2e8f0',
      cursor: 'pointer',
      minHeight: '140px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.08)';
    }}
    >
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '16px'
      }}>
        <span style={{
          fontSize: '32px',
          width: '32px',
          height: '32px',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {renderIcon('32px')}
        </span>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '10px',
          backgroundColor: `${color}15`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{
            fontSize: '20px',
            color: color,
            width: '20px',
            height: '20px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {renderIcon('20px')}
          </span>
        </div>
      </div>

      <div>
        <p style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#111827',
          margin: '0 0 4px 0'
        }}>
          {value}
        </p>
        <p style={{
          fontSize: '14px',
          color: '#64748b',
          margin: '0',
          fontWeight: '500'
        }}>
          {label}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;
