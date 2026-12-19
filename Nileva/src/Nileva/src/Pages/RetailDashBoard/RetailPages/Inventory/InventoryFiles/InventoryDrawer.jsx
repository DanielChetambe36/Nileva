import React, { useState } from "react";
import "./InventoryDrawer.css";

function InventoryDrawer({
  product,
  suppliers = [],
  history = [] ,
  onClose,
  onSave,
  onRestock,
}) {
  const [form, setForm] = useState({
    costPrice: product.costPrice,
    sellingPrice: product.sellingPrice,
    quantity: product.quantity,
    reorderLevel: product.reorderLevel,
    shelfLocation: product.shelfLocation,
    supplier: product.supplier,
    notes: product.notes,
  });

  const stockValue = form.costPrice * form.quantity;
  const expectedRevenue = form.sellingPrice * form.quantity;
  const [condition, setCondition] = useState("");
  const profitMargin =
    form.sellingPrice > 0
      ? (
          ((form.sellingPrice - form.costPrice) /
            form.sellingPrice) *
          100
        ).toFixed(1)
      : 0;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.type === "number"
          ? Number(e.target.value)
          : e.target.value,
    });
  };

  const handleConditionChange = (e) =>{
    if(e.target.name === "condition"){
      setCondition(e.target.value);
    }
  }

  const chooseSupplier = (supplier) => {
    setForm({
      ...form,
      supplier: supplier.name,
      costPrice: supplier.price,
    });
  };

  return (
    <div className="inventory-overlay">
      <div className="inventory-drawer">

        {/* Header */}

        <div className="drawer-header">

          <button
            className="close-btn"
            onClick={onClose}
          >
            ✕
          </button>

          <h2>Inventory</h2>

        </div>

        {/* Product */}

        <div className="product-summary">

          <img
            src={product.image}
            alt={product.name}
          />

          <div>

            <h3>{product.name}</h3>

            <p>
              <strong>SKU:</strong> {product.sku}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <span
              className={`status ${
                form.quantity > 0
                  ? "instock"
                  : "outstock"
              }`}
            >
              {form.quantity > 0
                ? "In Stock"
                : "Out of Stock"}
            </span>

          </div>

        </div>

        {/* Inventory */}

        <section>

          <h3>Inventory Information</h3>

          <div className="form-grid">

            <label>
              Cost Price

              <input
                type="number"
                name="costPrice"
                value={form.costPrice}
                onChange={handleChange}
              />

            </label>

            <label>
              Selling Price

              <input
                type="number"
                name="sellingPrice"
                value={form.sellingPrice}
                onChange={handleChange}
              />

            </label>

            <label>
              Quantity

              <input
                type="number"
                name="quantity"
                value={form.quantity}
                onChange={handleChange}
              />

            </label>

            <label>
              Reorder Level

              <input
                type="number"
                name="reorderLevel"
                value={form.reorderLevel}
                onChange={handleChange}
              />

            </label>

            <label>
              Shelf Location

              <input
                name="shelfLocation"
                value={form.shelfLocation}
                onChange={handleChange}
              />

            </label>

            <label>
              Condition

              <select name="condition" onChange={handleConditionChange}>
               <option value={"perishable"}>Perishable</option>
               <option value={"nonPerishable"}>Non-Perishable</option>
              </select>
               {condition === "perishable" && (
                    <div>
                      <div>
                        <label>Date of Manufacture</label>

                        <input
                          type="date"
                          name="dateOfBirth"
                        />
                      </div>

                       <div>
                        <label>Best Before:</label>

                        <input
                          type="date"
                          name="dateOfBirth"
                        />
                      </div>
                    </div>
                )}

            </label>

            <label>
              Supplier

              <select
                name="supplier"
                value={form.supplier}
                onChange={handleChange}
              >
                {suppliers.map((supplier) => (
                  <option
                    key={supplier.id}
                    value={supplier.name}
                  >
                    {supplier.name}
                  </option>
                ))}
              </select>

            </label>

          </div>
          <label>

            Notes

            <textarea
              rows="4"
              name="notes"
              value={form.notes}
              onChange={handleChange}
            />

          </label>

        </section>

        {/* Statistics */}

        <section>

          <h3>Inventory Statistics</h3>

          <div className="stats">

            <div>
              <h4>Stock Value</h4>
              <p>KES {stockValue.toLocaleString()}</p>
            </div>

            <div>
              <h4>Expected Revenue</h4>
              <p>KES {expectedRevenue.toLocaleString()}</p>
            </div>

            <div>
              <h4>Profit Margin</h4>
              <p>{profitMargin}%</p>
            </div>

          </div>

        </section>

        {/* Suppliers */}

        <section>

          <div className="section-title">

            <h3>Available Suppliers</h3>

            <button>
              View All
            </button>

          </div>

          <table>

            <thead>

              <tr>
                <th>Supplier</th>
                <th>Price</th>
                <th>MOQ</th>
                <th>Lead Time</th>
                <th>Rating</th>
                <th></th>
              </tr>

            </thead>

            <tbody>

              {suppliers.map((supplier) => (

                <tr key={supplier.id}>

                  <td>{supplier.name}</td>

                  <td>KES {supplier.price}</td>

                  <td>{supplier.moq}</td>

                  <td>{supplier.leadTime}</td>

                  <td>{supplier.rating}</td>

                  <td>

                    <button
                      className="select-btn"
                      onClick={() =>
                        chooseSupplier(supplier)
                      }
                    >
                      Select
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </section>

        {/* History */}

        <section>

          <h3>Stock History</h3>

          <table>

            <thead>

              <tr>

                <th>Date</th>
                <th>Action</th>
                <th>Quantity</th>

              </tr>

            </thead>

            <tbody>

              {history.map((item, index) => (

                <tr key={index}>

                  <td>{item.date}</td>

                  <td>{item.action}</td>

                  <td>{item.qty}</td>

                </tr>

              ))}

            </tbody>

          </table>

        </section>

        {/* Footer */}

        <div className="drawer-footer">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="save-btn"
            onClick={() => onSave(form)}
          >
            Save Changes
          </button>

          <button
            className="restock-btn"
            onClick={() => onRestock(product)}
          >
            Restock
          </button>

        </div>

      </div>
    </div>
  );
}

export default InventoryDrawer;