import { useState, useEffect } from "react";

const QuickViewModal = ({ product, onClose }) => {
  const [quantity, setQuantity] = useState(1);
  const [variant, setVariant] = useState("");

  useEffect(() => {
    if (product?.variants?.length) {
      setVariant(product.variants[0]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const handleAddToCart = () => {
    console.log("Add to cart:", product.id, variant, quantity);
  };

  return (
    <div className="modal">

      <button onClick={onClose}>X</button>

      <h2>{product.title}</h2>

      {/* Variants */}
      <select
        value={variant}
        onChange={(e) => setVariant(e.target.value)}
      >
        {product?.variants?.map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>

      {/* Quantity */}
      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(Number(e.target.value))}
      />

      <button onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default QuickViewModal