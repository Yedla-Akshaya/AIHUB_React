

import React, { useState } from 'react';
import ProductCard from './components/ProductCard'; 

function App() {
  const [product, setProduct] = useState({
    name: "Wireless Headphones",
    price: 2499,
    discountPercentage: 10,
    quantity: 5,
    isWishlisted: false,
    discountApplied: false
  });

  const handleApplyDiscount = () => {
    setProduct(prev => ({ ...prev, discountApplied: true }));
  };

  const handleToggleWishlist = () => {
    setProduct(prev => ({ ...prev, isWishlisted: !prev.isWishlisted }));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to My Smart Products Store</h1>
      {/* 2. Check that these prop names match what ProductCard expects */}
      <ProductCard 
        product={product} 
        onApplyDiscount={handleApplyDiscount} 
        onToggleWishlist={handleToggleWishlist} 
      />
    </div>
  );
}

export default App;