import React from "react";
import "./F1.css";

function Footer1() {
  return (
    <footer className="footer1">

      {/* CTA Section */}
      <div className="footer1-cta">
        <h2>Grow Your Business With TradePulse</h2>
        <button>🏪 Become a Seller</button>
      </div>

      <div className="footer1-container">

        {/* Brand */}
        <div className="footer1-section">
          <h2 className="brand-logo">🛒 TradePulse</h2>

          <p>
            A smart retail marketplace connecting customers,
            retailers, suppliers, distributors, and manufacturers
            through one digital ecosystem.
          </p>

          <div className="social-links">
            <a href="/">📘</a>
            <a href="/">📸</a>
            <a href="/">💼</a>
            <a href="/">🐦</a>
          </div>
        </div>

        {/* Categories */}
        <div className="footer1-section">
          <h3>Popular Categories</h3>

          <a href="/">Electronics</a>
          <a href="/">Phones & Tablets</a>
          <a href="/">Fashion</a>
          <a href="/">Home & Living</a>
          <a href="/">Groceries</a>
          <a href="/">Beauty Products</a>
        </div>

        {/* Quick Links */}
        <div className="footer1-section">
          <h3>Quick Links</h3>

          <a href="/">Home</a>
          <a href="/">Products</a>
          <a href="/">Deals</a>
          <a href="/">Stores</a>
          <a href="/">Become a Seller</a>
          <a href="/">About Us</a>
        </div>

        {/* Support */}
        <div className="footer1-section">
          <h3>Customer Support</h3>

          <a href="/">Help Center</a>
          <a href="/">Track Orders</a>
          <a href="/">Returns</a>
          <a href="/">Refund Policy</a>
          <a href="/">FAQs</a>
          <a href="/">Contact Us</a>
        </div>

        {/* Newsletter */}
        <div className="footer1-section">
          <h3>Stay Updated</h3>

          <p>
            Subscribe to receive offers, discounts and new arrivals.
          </p>

          <div className="newsletter">
            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>📧 Subscribe</button>
          </div>
        </div>

      </div>

      {/* Stats */}
      <div className="footer1-stats">
        <div>
          <h2>10K+</h2>
          <span>Products</span>
        </div>

        <div>
          <h2>500+</h2>
          <span>Sellers</span>
        </div>

        <div>
          <h2>25K+</h2>
          <span>Customers</span>
        </div>

        <div>
          <h2>47</h2>
          <span>Counties Served</span>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="trust-badges">
        <span>🔒 Secure Checkout</span>
        <span>✅ Verified Sellers</span>
        <span>🚚 Fast Delivery</span>
        <span>🛡 Buyer Protection</span>
      </div>

      {/* Payments */}
      <div className="payment-methods">
        <h4>Accepted Payments</h4>

        <div className="payment-icons">
          <span>💳 Visa</span>
          <span>💳 Mastercard</span>
          <span>📱 M-Pesa</span>
          <span>🏦 Bank Transfer</span>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer1-bottom">

        <p>
          © 2026 TradePulse. All Rights Reserved.
        </p>

        <div className="footer1-bottom-links">
          <a href="/">Privacy Policy</a>
          <a href="/">Terms of Service</a>
          <a href="/">Cookie Policy</a>
        </div>

      </div>

    </footer>
  );
}

export default Footer1;