import React from 'react';

// 3. Make sure these are inside curly braces {}
function ProductCard({ product, onApplyDiscount, onToggleWishlist }) {
  
  // 4. Ensure you are referencing "product.price", not just "price"
  const finalPrice = product.discountApplied 
    ? product.price - (product.price * (product.discountPercentage / 100)) 
    : product.price;

  return (
    <div style={{ border: '2px solid blue', padding: '15px', borderRadius: '10px', maxWidth: '280px', textAlign: 'center' }}>
      <img src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db" alt="headphones" width="120px" />
      <h2>{product.name}</h2>
      <p style={{ color: 'green', fontSize: '20px' }}>₹{finalPrice.toFixed(2)}/-</p>
      <p>Wishlist: {product.isWishlisted ? "❤️ Added" : "🤍 Empty"}</p>
      
      <button onClick={onApplyDiscount} style={{ margin: '5px' }}>Apply Discount</button>
      <button onClick={onToggleWishlist} style={{ margin: '5px' }}>Toggle Wishlist</button>
      <br /><br />

      {product.quantity === 0 ? (
        <p style={{ color: 'red', fontSize: '22px', fontWeight: 'bold' }}>Out of Stock</p>
      ) : (
        <button style={{ backgroundColor: 'purple', color: 'white', padding: '10px', border: 'none' }}>Add to Cart 🛒</button>
      )}
    </div>
  );
}

export default ProductCard; // 5. Check this export statement