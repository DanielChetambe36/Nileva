import React, { useState, useEffect } from "react";

const ProductModal = ({ product}) => {
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState("");
  const [color, setColor] = useState("");

  // Reset when product changes
  useEffect(() => {
    if (product) {
      setQty(1);
      setVariant(product.variants?.[0] || "Default");
      setColor(product.colors?.[0] || "N/A");
    }
  }, [product]);


  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
    >
      <div className="modal" role="document">

        {/* CLOSE */}
        <button className="close-x">
          ✕
        </button>

        <div className="modal-grid">

          {/* IMAGE */}
          <div>
            <div className="img">{product.img}</div>
          </div>

          {/* DETAILS */}
          <div>

            <div>
              <div>
                <h3>{product.title}</h3>
                <div className="muted">{product.vendor}</div>

                <div>
                  <span className="price">
                    KES {product.price.toLocaleString()}
                  </span>

                  {product.old && (
                    <span className="old-price">
                      KES {product.old.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <div className="muted">⭐ {product.rating}</div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div>{product.desc}</div>

            {/* VARIANTS + COLORS */}
            <div>

              <div>
                <label>Size:</label>
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                >
                  {(product.variants?.length
                    ? product.variants
                    : ["Default"]
                  ).map((v, i) => (
                    <option key={i} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Color:</label>
                <select
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                >
                  {(product.colors?.length
                    ? product.colors
                    : ["N/A"]
                  ).map((c, i) => (
                    <option key={i} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* QUANTITY */}
            <div>
              <button
                className="small-btn"
                onClick={() => setQty(q => Math.max(1, q - 1))}
              >
                -
              </button>

              <span>{qty}</span>

              <button
                className="small-btn"
                onClick={() =>
                  setQty(q => (q < product.stock ? q + 1 : q))
                }
              >
                +
              </button>
            </div>

            {/* ACTIONS */}
            <div>
              <button
                className="btn"
                disabled={product.stock === 0}
              >
                Add to cart
              </button>

              <button className="small-btn">
                ♡ Wishlist
              </button>
            </div>

            {/* STOCK */}
            <div className="muted">
              {product.stock > 0
                ? `In stock: ${product.stock}`
                : "Out of stock"}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal