import { useState } from "react";

function CreatePromotionModal({
  promotions,
  setPromotions,
  closeModal
}) {

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [productId, setProductId] = useState("");
  const [discount, setDiscount] = useState("");

  const addPromotion = () => {

    const newPromotion = {
      id: Date.now(),
      name,
      type,
      productId,
      discount,
      revenue: 0,
      status: "Draft"
    };

    setPromotions([
      ...promotions,
      newPromotion
    ]);

    closeModal();
  };

  return (
    <div className="modal-overlay">

      <div className="modal">

        <h2>Create Promotion</h2>

        <input
          placeholder="Promotion Name..."
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          placeholder="Promotion Type..."
          value={type}
          onChange={(e) =>
            setType(e.target.value)
          }
        />

        <input
          placeholder="Product ID..."
          value={productId}
          onChange={(e) =>
            setProductId(e.target.value)
          }
        />

        <input
          placeholder="Discount"
          value={discount}
          onChange={(e) =>
            setDiscount(e.target.value)
          }
        />

        <button
          onClick={addPromotion}
        >
          Save Promotion
        </button>

        <button
          onClick={closeModal}
        >
          Cancel
        </button>

      </div>

    </div>
  );
}

export default CreatePromotionModal;