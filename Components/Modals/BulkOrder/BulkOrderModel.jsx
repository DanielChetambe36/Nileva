import React, { useState } from "react";
import "./BulkOrderModel.css";
function BulkOrderModal({isOpen, onClose, product}) {
  const [quantity, setQuantity] = useState("");
  const [budget, setBudget] = useState("");
  const [location, setLocation] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    const orderData = {
      product: product.name,
      quantity,
      budget,
      location,
      deliveryDate,
      notes
    };

    console.log(orderData);

    alert("Bulk order request submitted!");
    onClose();
  };

  return (
    <div className="bulk-overlay">
      <div className="bulk-modal">

        <div className="bulk-header">
          <h2>📦 Bulk Order Request</h2>
          <button onClick={onClose}>✖</button>
        </div>

        <div className="bulk-product">
          <img
            src={product.image}
            alt={product.name}
          />
          <div>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
          </div>
        </div>

        <div className="bulk-form">

          <label>Quantity Needed</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) =>
              setQuantity(e.target.value)
            }
          />

          <label>Expected Budget</label>
          <input
            type="text"
            value={budget}
            onChange={(e) =>
              setBudget(e.target.value)
            }
          />

          <label>Delivery Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

          <label>Required By Date</label>
          <input
            type="date"
            value={deliveryDate}
            onChange={(e) =>
              setDeliveryDate(e.target.value)
            }
          />

          <label>Additional Notes</label>
          <textarea
            rows="4"
            value={notes}
            onChange={(e) =>
              setNotes(e.target.value)
            }
          />

          <div className="bulk-buttons">
            <button
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="submit-btn"
              onClick={handleSubmit}
            >
              Submit Request
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default BulkOrderModal;