
import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

function App() {
  // Primitive State
  const [username] = useState("Akshaya");

  // Array State (Products)
  const [products] = useState([
    {
      id: 1,
      imgsrc: "/src/assets/burger.png",
      name: "Veg Burger",
      kind: "Veg",
      description: "Tasty burger",
      price: 120,
      isavailable: true,
    },
    {
      id: 2,
      imgsrc: "/src/assets/pizza.png",
      name: "Pizza",
      kind: "Veg",
      description: "Cheesy pizza",
      price: 250,
      isavailable: false,
    },
    {
      id: 3,
      imgsrc: "/src/assets/pasta.png",
      name: "Pasta",
      kind: "Veg",
      description: "Creamy pasta",
      price: 200,
      isavailable: true,
    },
  ]);

  // Array State (Cart)
  const [cart, setCart] = useState([]);

  // Object State (User)
  const [user] = useState({
    name: "Akshaya",
    location: "hyderabad",
  
  });

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        {username}'s Restaurant ({user.location})
      </h2>


      <div className="Container">
        {products.map((item) => (
          <Header key={item.id} product={item} addToCart={addToCart} />
        ))}
   

      </div>
      <Cart cart={cart} />
      <Footer />
    </div>
  );
}

export default App;

