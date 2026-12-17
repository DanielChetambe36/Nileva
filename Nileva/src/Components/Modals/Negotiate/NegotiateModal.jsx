import React, { useState } from "react";
import "./NegotiateModal.css";

function NegotiateModal({
  isOpen,
  onClose,
  product
}) {

  const [quantity, setQuantity] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [reason, setReason] = useState("");

  if (!isOpen || !product) return null;

  const currentPrice =
    Number(product.price.replace(/[^0-9]/g, ""));

  const savings =
    quantity && offerPrice
      ? (currentPrice - offerPrice) * quantity
      : 0;

  const handleSubmit = () => {

    const offer = {
      productId: product.id,
      quantity,
      offerPrice,
      reason
    };

    console.log(offer);

    alert("Negotiation request sent!");

    onClose();
  };

  return (
    <div className="negotiation-overlay">

      <div className="negotiation-modal">

        <div className="negotiation-header">
          <h2>🤝 Price Negotiation</h2>

          <button onClick={onClose}>
            ✖
          </button>
        </div>

        <div className="product-info">

          <img
            src={product.image}
            alt={product.name}
          />

          <div>
            <h3>{product.name}</h3>
            <p>
              Current Price:
              {product.price}
            </p>

            <p>
              Retailer:
              {product.store}
            </p>
          </div>

        </div>

        <div className="negotiation-form">

          <label>Quantity Needed</label>

          <input
            type="number"
            value={quantity}
            onChange={(e)=>
              setQuantity(e.target.value)
            }
          />

          <label>
            Your Proposed Unit Price
          </label>

          <input
            type="number"
            value={offerPrice}
            onChange={(e)=>
              setOfferPrice(e.target.value)
            }
          />

          <label>
            Reason (Optional)
          </label>

          <textarea
            rows="4"
            value={reason}
            onChange={(e)=>
              setReason(e.target.value)
            }
          />

          <div className="savings-box">

            Estimated Savings:

            <strong>
              KES {savings.toLocaleString()}
            </strong>

          </div>

          <div className="action-buttons">

            <button
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="offer-btn"
              onClick={handleSubmit}
            >
              Send Offer
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default NegotiateModal;