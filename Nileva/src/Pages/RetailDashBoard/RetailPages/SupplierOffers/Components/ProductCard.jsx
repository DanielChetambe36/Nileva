
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />
      <div className="content">
      <h3>{product.name}</h3>
      <h4>{product.brand}</h4>

      <small>{product.category}</small>

      <h4>{product.price}</h4>
      </div>

      <div className="product-actions">
        <button>Add to Order</button>
         <button>❤️</button>
      </div>
    </div>
  );
}

export default ProductCard;