import React, { useContext } from "react";
import foodItems from "../data";
import "../styles/Menu.css";
import { CartContext } from "../context/CartContext";

function Menu() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="menu">
      <h2>📋 Our Menu</h2>
      <div className="menu-grid">
        {foodItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button className="btn" onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
