import "./ProductCard.css"
function ProductCard1({
  product,
  selectedProducts,
  onToggle,
  onView,
  onAdd
}) {

  return (
    <div className="product-card">

      <div className="card-header">
        <span className="verified-badge">
          ✓ Verified
        </span>
      </div>
      <input
        type="checkbox"
        checked={selectedProducts.some(p => p.id ===product.id)}
        onChange={() =>
          onToggle(product)
        }
      />

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-infos">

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

        <p className="price">
          Ksh {product.wholesalePrice}
        </p>

        <p className="stock">
          Stock Available:
          {product.stock}
        </p>

      </div>

      <div className="card-actions">

        <button
          className="view-btn"
          onClick={() => onView(product)}
        >
          View Details
        </button>

        <button
          className="inventory-btn"
          onClick={() => onAdd(product)}
        >
          Add To Inventory
        </button>

      </div>

    </div>
  );
}

export default ProductCard1;