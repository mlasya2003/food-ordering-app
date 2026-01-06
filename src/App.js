import React, { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./componets/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import Toast from "./componets/Toast";
import { CartContext } from "./context/CartContext";

function App() {
  const { message } = useContext(CartContext);

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
      <Toast message={message} />
    </div>
  );
}

export default App;
