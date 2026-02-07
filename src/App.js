import React, { useState, useEffect } from "react";
import "./App.css";
import Navbar from "./navBar";   // ✅ Correct import

function App() {
  const products = [
    { id: 1, name: "Shoes", price: 2000, image: "./images/shoe.jpg" },
    { id: 2, name: "T-Shirt", price: 800, image: "./images/shirt.jpg" },
    { id: 3, name: "Watch", price: 1500, image: "./images/watch.jpg" },
    { id: 4, name: "Bag", price: 1200, image: "./images/bag.jpg" }
  ];

  const [cart, setCart] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) setCart(savedCart);
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Increase quantity
  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ));
  };

  // Remove item
  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  // 🛒 Total cart count for Navbar
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="container">
      
      {/* 🔥 NAVBAR */}
      <Navbar cartCount={cartCount} />

      <p className="size" >🛍️ My E-Commerce Store</p>

      <h2>Products</h2>
      
      <div className="products">
        {products.map(product => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)} style={{height:"50px", width:"120px"}}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <h2>🛒 Cart</h2>
      {cart.length === 0 ? (
        <p style={{margin:"0px", marginLeft:"100px", fontWeight:"bold", fontSize:"20px"}}>
          Cart is empty
        </p>
      ) : (
        <div className="container">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p>{item.name}</p>
                <p>₹{item.price}</p>
                <div>
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span> {item.quantity} </span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>
              </div>
              <button onClick={() => removeItem(item.id)}>❌</button>
            </div>
          ))}
          <h3>Total: ₹{totalPrice}</h3>
        </div>
      )}

      <div className="formContainer">
        <h2>📝 Checkout Form</h2>
        <form className="checkout">
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <button type="submit">Place Order</button>
        </form>
      </div>

    </div>
  );
}

export default App;
