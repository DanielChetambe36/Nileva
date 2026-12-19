import "./ProductDetailsModal.css";

function ProductDetailsModal({
  product,
  onClose
}) 
{
  return (
    <div className="modal-overlay">

      <div className="details-modal">

        <div className="modal-header">
          <h2>Product Details</h2>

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
            <strong>SKU:</strong>
            {product.sku}
          </p>

          <p>
            <strong>Supplier:</strong>
            {product.supplier}
          </p>

          <p>
            <strong>Available Stock:</strong>
            {product.stock}
          </p>

          <p>
            <strong>Wholesale Price:</strong>
            Ksh {product.wholesalePrice}
          </p>

          <div className="description">
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetailsModal;