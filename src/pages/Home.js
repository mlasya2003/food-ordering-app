import React from "react";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-text">
          <h1>🍕 Order Delicious Food Online</h1>
          <p>
            Fresh, Fast & Tasty meals delivered right to your doorstep.
          </p>
          <a href="/menu" className="btn">
            View Menu
          </a>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
            alt="Delicious Food"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your food delivered in under 30 minutes.</p>
        </div>
        <div className="feature-card">
          <h3>🥗 Fresh Ingredients</h3>
          <p>We use only fresh and high-quality ingredients.</p>
        </div>
        <div className="feature-card">
          <h3>💳 Easy Payment</h3>
          <p>Multiple payment options available online.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
