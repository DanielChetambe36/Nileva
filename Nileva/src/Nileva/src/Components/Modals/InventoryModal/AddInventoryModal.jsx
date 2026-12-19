import "./AddInventoryModal.css";
import { useState } from "react";

function AddInventoryModal({
  product,
  onClose,
  onSave
}) {

  const [inventoryData, setInventoryData] =
    useState({
      sellingPrice: "",
      quantity: "",
      reorderLevel: "",
      location: "",
      notes: ""
    });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInventoryData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    onSave({
      ...product,
      ...inventoryData
    });

    onClose();
  };

  const profit =
    inventoryData.sellingPrice
      ? inventoryData.sellingPrice -
        product.wholesalePrice
      : 0;

  return (
    <div className="modal-overlay">

      <div className="inventory-modal">

        <div className="modal-header">
          <h2>Add To Inventory</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-content">

          <img
            src={product.image}
            alt={product.name}
          />

          <h3>{product.name}</h3>

          <p>
            <strong>Brand:</strong>
            {product.brand}
          </p>

          <p>
            <strong>Category:</strong>
            {product.category}
          </p>

          <p>
            <strong>Supplier:</strong>
            {product.supplier}
          </p>

          <p>
            <strong>Wholesale Price:</strong>
            Ksh {product.wholesalePrice}
          </p>

          <hr />

          <select>
            <option>--Select Variant--</option>
          </select>

          <div className="form-group">
            <label>Selling Price</label>

            <input
              type="number"
              min={0}
              name="sellingPrice"
              value={inventoryData.sellingPrice}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Quantity</label>

            <input
              type="number"
              min={0}
              name="quantity"
              value={inventoryData.quantity}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Reorder Level</label>

            <input
              type="number"
              min={0}
              name="reorderLevel"
              value={inventoryData.reorderLevel}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Shelf Location</label>

            <input
              type="text"
              name="location"
              value={inventoryData.location}
              onChange={handleChange}
              placeholder="Aisle A - Shelf 2"
            />
          </div>

          <div className="form-group">
            <label>Notes</label>

            <textarea
              name="notes"
              value={inventoryData.notes}
              onChange={handleChange}
            />
          </div>

          <div className="profit-box">
            Expected Profit Per Unit:
            <strong>
              Ksh {profit}
            </strong>
          </div>

        </div>

        <div className="modal-footer">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="save-btn"
            onClick={handleSubmit}
          >
            Add To Inventory
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddInventoryModal;