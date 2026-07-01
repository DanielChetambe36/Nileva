import { useState, useEffect } from "react";


function ProductCard({value, delivery, image, name, price1, price2, stock, meta2, meta3,}){

  // State for current stock
  const [currentStock, setCurrentStock] = useState(stock);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("");

  // Function to update stock (simulate real-time sales)
  function updateStock() {
    setCurrentStock((prev) => {
      let newStock = prev - Math.floor(Math.random() * 3); // simulate sales
      if (newStock < 0) newStock = 0;
      return newStock;
    });
  }

  // Run every 5 seconds
  useEffect(() => {
    const interval = setInterval(updateStock, 5000);
    return () => clearInterval(interval);
  }, []);

  // Determine stock status
  useEffect(() => {
    if (currentStock > 10) {
      setStatus("In Stock");
      setColor("green");
    } else if (currentStock > 3) {
      setStatus("Limited Stock");
      setColor("orange");
    } else {
      setStatus("Almost Sold Out");
      setColor("gold");
    }
  }, [currentStock]);


  return (
    <div className="product-card">
      <div className="discount-badge">{value}%</div>
      <div className="delivery-badge">{delivery}</div>

      <img src={image} alt="Product" style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }} />

      <h3>{name}</h3>

      <p className="price">
        <span className="new-price">${price1}</span>
        <span className="old-price">${price2}</span>
      </p>

      <p className="stock">🟡 Current Stock:<b style={{color: "#083e94", fontSize:"20px"}}> {currentStock} </b></p>

      {/* Dynamic Stock Status Button */}
      <button
        className="stock-status"
        style={{
          backgroundColor: color,
          color: "white",
          padding: "4px",
          border: "none",
          borderRadius: "5px",
        }}
      >
        {status}
      </button>

      <div className="product-actions">
        <button className="primary">Add to Cart</button>
        <button className="secondary">{meta2}</button>
        <button className="outline">{meta3}</button>
        <button className="wishlist">♡</button>
      </div>
    </div>
  );
}

export default ProductCard