import { useState } from "react";

function OrderModal({ open, onClose }) {

  const [sku, setSku] = useState("");
  const [qty, setQty] = useState("");

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">

        <h2>
          Interactive Supplier Order
        </h2>

        <div className="row">
          <input
            value={sku}
            onChange={(e)=>
              setSku(e.target.value)
            }
            placeholder="Item SKU"
          />

          <input
            value={qty}
            onChange={(e)=>
              setQty(e.target.value)
            }
            placeholder="Qty"
          />

          <button>Add</button>
        </div>

        <div className="modal-actions">
          <button onClick={onClose}>
            Close
          </button>

          <button>
            Send Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderModal;