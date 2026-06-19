 
import Note from "./Note";

const Header = ({ product, addToCart }) => {
  return (
    <div style={{ border: "1px solid black", padding: "10px", width: "300px" }}>
      <div style={{ textAlign: "center" ,backgroundColor:"white"}}>
        <img src={product.imgsrc} alt="product" width="120" />
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
        <p style={{ color: "green" }}>{product.kind}</p>
        <p>{product.description}</p>

        {product.isavailable ? (
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        ) : (
          <p style={{ color: "red" }}>Out of Stock</p>
        )}

        <Note text="20% OFF Order Now ❤️" />
      </div>
    </div>
  );
};


export default Header;
