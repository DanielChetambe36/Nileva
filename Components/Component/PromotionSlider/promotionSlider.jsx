import React, { useEffect, useState } from "react";

const promotions = [
  {
    retailer: "Jumia Store",
    title: "Electronics Flash Sale",
    desc: "Smartphones & laptops discounted",
    discount: "Up to 45% OFF",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    retailer: "Naivas Supermarket",
    title: "Grocery Weekend Deals",
    desc: "Household essentials & food items",
    discount: "Up to 30% OFF",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e",
  },
  {
    retailer: "TechZone Kenya",
    title: "Gaming Gear Sale",
    desc: "Consoles, keyboards & accessories",
    discount: "Up to 50% OFF",
    image:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
  },
];

function PromotionSlider() {
  const [index, setIndex] = useState(0);

  // ✅ FIXED: stable interval (runs once only)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % promotions.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setIndex((prev) => (prev + 1) % promotions.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + promotions.length) % promotions.length);
  };

  const goShop = () => {
    alert("Navigate to shop page");
  };

  const goDeals = () => {
    alert("Navigate to deals page");
  };

  const savePromo = () => {
    alert("Promotion saved!");
  };

  const promo = promotions[index];

  const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    fontFamily: "Arial",
    color: "white",
    background: "#0f172a",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
  },

  card: {
    background: "#111827",
  },

  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },

  content: {
    padding: "15px",
  },

  retailer: {
    fontSize: "12px",
    color: "#60a5fa",
  },

  title: {
    fontSize: "18px",
    marginTop: "5px",
  },

  desc: {
    fontSize: "14px",
    color: "#cbd5e1",
    marginTop: "5px",
  },

  discount: {
    marginTop: "8px",
    color: "#fbbf24",
    fontWeight: "bold",
  },

  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "12px",
    flexWrap: "wrap",
  },

  primary: {
    background: "#22c55e",
    color: "white",
    border: "none",
    padding: "8px 10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  secondary: {
    background: "#3b82f6",
    color: "white",
    border: "none",
    padding: "8px 10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  outline: {
    background: "transparent",
    border: "1px solid #cbd5e1",
    color: "#cbd5e1",
    padding: "8px 10px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  controls: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 15px",
    background: "#0b1220",
  },
};

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img src={promo.image} alt="promo" style={styles.image} />

        <div style={styles.content}>
          <div style={styles.retailer}>{promo.retailer}</div>
          <div style={styles.title}>{promo.title}</div>
          <div style={styles.desc}>{promo.desc}</div>
          <div style={styles.discount}>{promo.discount}</div>

          <div style={styles.actions}>
            <button style={styles.primary} onClick={goShop}>
              Shop
            </button>
            <button style={styles.secondary} onClick={goDeals}>
              Deals
            </button>
            <button style={styles.outline} onClick={savePromo}>
              Save
            </button>
          </div>
        </div>
      </div>

      <div style={styles.controls}>
        <button onClick={prev}>⬅ Prev</button>
        <button onClick={next}>Next ➡</button>
      </div>
    </div>
  );
}

export default PromotionSlider;