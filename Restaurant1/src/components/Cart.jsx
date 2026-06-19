
const Cart = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "10px", background: "#f5f5f5", marginTop: "20px" }}>
      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>No items</p>
      ) : (
        cart.map((item, index) => <p key={index}>{item.name}</p>)
      )}
      <h4>Total: ₹{total}</h4>
    </div>
  );
};

export default Cart;
