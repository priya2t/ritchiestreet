import React from 'react';
import DesktopProductCard from './DesktopProductCard';

const DesktopProductGrid = ({ products, onPriceCompare }) => {
  if (!products || products.length === 0) {
    return <p className="rsd-empty">No products found.</p>;
  }

  return (
    <div className="rsd-product-grid">
      {products.map((product) => (
        <DesktopProductCard
          key={product.id}
          product={product}
          onPriceCompare={onPriceCompare}
        />
      ))}
    </div>
  );
};

export default DesktopProductGrid;
