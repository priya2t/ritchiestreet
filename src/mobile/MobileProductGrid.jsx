import React from 'react';
import MobileProductCard from './MobileProductCard';

const MobileProductGrid = ({ products = [], onPriceCompare }) => {
  if (!products.length) {
    return (
      <div className="mobile-products-empty">
        No products available.
      </div>
    );
  }

  return (
    <div className="mobile-product-grid">
      {products.map((product) => (
        <MobileProductCard
          key={product.id}
          product={product}
          onPriceCompare={onPriceCompare}
        />
      ))}
    </div>
  );
};

export default React.memo(MobileProductGrid);
