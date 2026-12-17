import React, { useState, useEffect } from "react";
import CartItem from "../../Components/Cards/CartItem";
import { useNavigate } from "react-router-dom";
import './cart.css'
import initialItems from "../../data/initialItems";

function CartPage() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(initialItems);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [summary, setSummary] = useState({
    subtotal: 0,
    discount: 0,
    tax: 0,
    shipping: 0,
    total: 0
  });

  // ================= UPDATE SUMMARY =================
  useEffect(() => {
    let subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );

    let discountAmount = subtotal * couponDiscount;
    let tax = (subtotal - discountAmount) * 0.16;
    let shipping = subtotal > 5000 ? 0 : 200;
    let total = subtotal - discountAmount + tax + shipping;

    setSummary({
      subtotal,
      discount: discountAmount,
      tax,
      shipping,
      total
    });
  }, [cartItems, couponDiscount]);

  // ================= HANDLERS =================
  const changeQty = (id, change) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          let newQty = item.qty + change;

          if (newQty < 1) newQty = 1;
          if (newQty > item.stock) {
            alert("Maximum stock limit reached!");
            newQty = item.stock;
          }

          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyCoupon = (code) => {
    if (code === "SAVE10") {
      setCouponDiscount(0.1);
      alert("10% discount applied!");
    } else {
      setCouponDiscount(0);
      alert("Invalid coupon");
    }
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <div className="cart-header">
        <div className="cart-header-left">
          <button onClick={() => navigate(-1)}>⬅ Back</button>
          <div className="cart-title">Your Shopping Cart</div>
        </div>

        <div className="search-bar">
          <input type="text" placeholder="Search products..." />
        </div>

        <div className="cart-icon">
          🛒
          <div className="cart-count">{cartItems.length}</div>
        </div>
      </div>

      {/* ================= BODY ================= */}
      <div className="container">
        {cartItems.length === 0 ? (
          <div className="empty">
          <h3>Your  🛒 Cart is empty</h3>
          <p>Start adding items!</p>
        </div>
        ) : (
          <div className="cart-layout">

          {/* CART ITEMS */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onChangeQty={changeQty}
                onRemove={removeItem}
              />
            ))}
          </div>

          {/* SUMMARY */}
          <div className="summary">
            <h3>Price Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>KES {summary.subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Discount</span>
              <span>- KES {summary.discount.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>
                {summary.shipping === 0 ? "Free" : `KES ${summary.shipping}`}
              </span>
            </div>

            <div className="summary-row">
              <span>Tax (VAT 16%)</span>
              <span>KES {summary.tax.toFixed(2)}</span>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Total</span>
              <span>KES {summary.total.toFixed(2)}</span>
            </div>

            {/* Coupon */}
            <CouponSection applyCoupon={applyCoupon} />

            {/* Buttons */}
            <button
              className="action-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <button
              className="action-btn"
              onClick={() => navigate("/shop")}
            >
              Continue Shopping
            </button>
          </div>

        </div>
        )}
      </div>
    </>
  );
}

// ================= COUPON COMPONENT =================
function CouponSection({ applyCoupon }) {
  const [code, setCode] = useState("");

  return (
    <div className="coupon-section">
      <input
        type="text"
        placeholder="Enter coupon code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />
      <button onClick={() => applyCoupon(code)}>Apply</button>
    </div>
  );
}

export default CartPage