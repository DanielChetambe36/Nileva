import { useState } from "react";
import "./BulkLoadModal.css";

function BulkLoadModal({
  selectedProducts,
  onClose,
  onSave
}) {

  const [products, setProducts] =
    useState(
      selectedProducts.map(product => ({
        ...product,
        sellingPrice:
          product.wholesalePrice || "",
        quantity: 1,
        reorderLevel: 5
      }))
    );

  const handleChange = (
    id,
    field,
    value
  ) => {

    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? {
              ...product,
              [field]: value
            }
          : product
      )
    );

  };

  const handleSave = () => {
    onSave(products);
    onClose();
  };

  return (
    <div className="modal-overlay">

      <div className="bulk-modal">

        <div className="modal-header">

          <h2>
            Bulk Load Products
          </h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>

        </div>

        <div className="modal-content">

          <div className="summary-box">

            <h3>
              Selected Products:
              {" "}
              {products.length}
            </h3>

          </div>

          <table className="bulk-table">

            <thead>

              <tr>

                <th>Image</th>

                <th>Product</th>

                <th>Cost</th>

                <th>Selling Price</th>

                <th>Quantity</th>

                <th>Reorder</th>

              </tr>

            </thead>

            <tbody>

              {products.map(product => (

                <tr key={product.id}>

                  <td>

                    <img
                      src={product.image}
                      alt={product.name}
                      className="table-image"
                    />

                  </td>

                  <td>

                    {product.name}

                  </td>

                  <td>

                    Ksh
                    {" "}
                    {product.wholesalePrice}

                  </td>

                  <td>

                    <input
                      type="number"
                      value={
                        product.sellingPrice
                      }
                      onChange={(e) =>
                        handleChange(
                          product.id,
                          "sellingPrice",
                          e.target.value
                        )
                      }
                    />

                  </td>

                  <td>

                    <input
                      type="number"
                      value={
                        product.quantity
                      }
                      onChange={(e) =>
                        handleChange(
                          product.id,
                          "quantity",
                          e.target.value
                        )
                      }
                    />

                  </td>

                  <td>

                    <input
                      type="number"
                      value={
                        product.reorderLevel
                      }
                      onChange={(e) =>
                        handleChange(
                          product.id,
                          "reorderLevel",
                          e.target.value
                        )
                      }
                    />

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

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
            onClick={handleSave}
          >
            Add To Inventory
          </button>

        </div>

      </div>

    </div>
  );
}

export default BulkLoadModal;