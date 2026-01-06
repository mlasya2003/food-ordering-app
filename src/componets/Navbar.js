import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);

  // calculate total items in cart
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">🍔 FoodApp</Link>
      </div>
      <div className="navbar-right">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/cart" className="cart-link">
          Cart
          {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
        </Link>
        <Link to="/auth">Login / Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
