import React, { useState, useEffect } from "react";
import "./Checkout.css";

const Checkout = () => {

  // Simulated cart items
  const [cartItems] = useState([
    { name: "Milk", price: 100, quantity: 2, shopName: "SuperShop" },
    { name: "Bread", price: 50, quantity: 1, shopName: "SuperShop" }
  ]);

  // Promotions
  const promotions = [
    { code: "SAVE10", discountPercent: 10 },
    { code: "OFFER20", discountPercent: 20 }
  ];

  // State
  const [address, setAddress] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoMessage, setPromoMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");

  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);
  const [grandTotal, setGrandTotal] = useState(0);

  const [confirmationMessage, setConfirmationMessage] = useState("");

  // Calculate subtotal on load
  useEffect(() => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setSubtotal(total);
  }, [cartItems]);

  // Recalculate totals whenever subtotal or discount changes
  useEffect(() => {
    const taxValue = (subtotal - discount) * 0.05;
    const total = subtotal - discount + taxValue;

    setTax(taxValue);
    setGrandTotal(total);
  }, [subtotal, discount]);

  // Apply promo
  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    const promo = promotions.find((p) => p.code === code);

    if (promo) {
      const discountValue = subtotal * (promo.discountPercent / 100);
      setDiscount(discountValue);
      setPromoMessage(`✅ Promo applied: ${promo.discountPercent}% off`);
    } else {
      setDiscount(0);
      setPromoMessage("❌ Invalid or expired promo code");
    }
  };

  // Confirm payment
  const handlePayment = () => {
    if (!address) {
      setConfirmationMessage("⚠️ Please enter your delivery address.");
      return;
    }

    if (!paymentMethod) {
      setConfirmationMessage("⚠️ Please select a payment method.");
      return;
    }

    setConfirmationMessage(`
      ✅ Payment successful via ${paymentMethod}!
      📦 Delivery Address: ${address}
      💰 Amount Paid: KES ${grandTotal.toFixed(2)}
      Thank you for shopping with us!
          `);
    };

  return (
    <div className="checkout-container">
      <header className="checkout-header">
        <h1>🧾 Checkout</h1>
        <p>Review your items and complete your order</p>
      </header>

      {/* Delivery */}
      <section className="checkout-section">
        <h2>📍 Delivery Information</h2>
        <input
          type="text"
          placeholder="e.g., Kibabii University, Bungoma"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </section>

      {/* Promo */}
      <section className="checkout-section">
        <h2>🎟️ Promo Code</h2>
        <input
          type="text"
          placeholder="e.g., SAVE10"
          value={promoCode}
          onChange={(e) => setPromoCode(e.target.value)}
        />
        <button onClick={applyPromo}>Apply Promo</button>
        <p>{promoMessage}</p>
      </section>

      {/* Cart */}
      <section className="checkout-section">
        <h2>🛒 Cart Summary</h2>

        {cartItems.map((item, index) => (
          <div key={index} className="cart-item">
            <p>
              <strong>{item.name}</strong> ({item.quantity} x {item.price}) =
              KES {(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}

        <div className="price-summary">
          <p>Subtotal: {subtotal.toFixed(2)}</p>
          <p>Discount: {discount.toFixed(2)}</p>
          <p>Tax (5%): {tax.toFixed(2)}</p>
          <hr />
          <h3>Grand Total: {grandTotal.toFixed(2)}</h3>
        </div>
      </section>

      {/* Payment */}
      <section className="checkout-section">
        <h2>💳 Payment Method</h2>
        <select
          value = {paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="">Select Payment Method</option>
          <option value="M-Pesa">M-Pesa</option>
          <option value="Card">Credit/Debit Card</option>
          <option value="PayPal">PayPal</option>
        </select>
      </section>
       {paymentMethod === "M-Pesa" && (
              <input type="text" placeholder="Enter Mobile Number..." style={{width:"300px", marginLeft:"30px"}}  />
            )}

      {/* Confirm */}
      <section className="checkout-section confirm-section">
        <button onClick={handlePayment}>Proceed to Payment</button>
        <p style={{ whiteSpace: "pre-line" }}>{confirmationMessage}</p>
      </section>
    </div>
  );
};

export default Checkout