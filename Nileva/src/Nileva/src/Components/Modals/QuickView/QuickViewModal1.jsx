import { useState, useEffect } from "react";
import "./Quick.css";

const QuickViewModal1 = () => {

  // ✅ SAMPLE PRODUCTS (10)
  const products = [
    {
      id: 1,
      title: "AlphaPhone X200",
      price: 39900,
      rating: 4.8,
      category: "Phones",
      tags: ["electronics", "smart"],
      description: "Flagship smartphone with amazing camera.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Black",
          sizes: [
            { size: "64GB", stock: 5 },
            { size: "128GB", stock: 3 }
          ]
        },
        {
          color: "Blue",
          sizes: [
            { size: "64GB", stock: 2 },
            { size: "128GB", stock: 4 }
          ]
        }
      ]
    },

    {
      id: 2,
      title: "Studio Buds Pro",
      price: 8900,
      rating: 4.6,
      category: "Audio",
      tags: ["electronics"],
      description: "Noise cancelling wireless earbuds.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "White",
          sizes: [{ size: "Standard", stock: 10 }]
        }
      ]
    },

    {
      id: 3,
      title: "Smart Watch Z",
      price: 12500,
      rating: 4.5,
      category: "Wearables",
      tags: ["fitness"],
      description: "Track your health and fitness daily.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Black",
          sizes: [{ size: "42mm", stock: 7 }]
        }
      ]
    },

    {
      id: 4,
      title: "Gaming Mouse X",
      price: 3500,
      rating: 4.7,
      category: "Accessories",
      tags: ["gaming"],
      description: "High precision gaming mouse.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Red",
          sizes: [{ size: "Standard", stock: 12 }]
        }
      ]
    },

    {
      id: 5,
      title: "Mechanical Keyboard",
      price: 7200,
      rating: 4.9,
      category: "Accessories",
      tags: ["gaming"],
      description: "RGB mechanical keyboard.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Black",
          sizes: [{ size: "Full", stock: 6 }]
        }
      ]
    },

    {
      id: 6,
      title: "Laptop Pro 15",
      price: 95000,
      rating: 4.8,
      category: "Computers",
      tags: ["electronics"],
      description: "High performance laptop.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Gray",
          sizes: [{ size: "16GB RAM", stock: 3 }]
        }
      ]
    },

    {
      id: 7,
      title: "Portable Speaker",
      price: 4800,
      rating: 4.4,
      category: "Audio",
      tags: ["music"],
      description: "Loud and compact speaker.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Black",
          sizes: [{ size: "Standard", stock: 8 }]
        }
      ]
    },

    {
      id: 8,
      title: "Tablet S10",
      price: 28500,
      rating: 4.6,
      category: "Tablets",
      tags: ["electronics"],
      description: "Portable tablet for work and play.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Silver",
          sizes: [{ size: "128GB", stock: 5 }]
        }
      ]
    },

    {
      id: 9,
      title: "VR Headset",
      price: 32000,
      rating: 4.7,
      category: "Gaming",
      tags: ["gaming"],
      description: "Immersive VR experience.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "White",
          sizes: [{ size: "Standard", stock: 4 }]
        }
      ]
    },

    {
      id: 10,
      title: "Power Bank 20K",
      price: 2500,
      rating: 4.5,
      category: "Accessories",
      tags: ["battery"],
      description: "Fast charging power bank.",
      images: ["https://via.placeholder.com/200"],
      variants: [
        {
          color: "Black",
          sizes: [{ size: "20000mAh", stock: 15 }]
        }
      ]
    }
  ];

  // ✅ STATE
  const [product, setProduct] = useState(products[0]);
  const [isOpen, setIsOpen] = useState(true);

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  // INIT VARIANTS
  useEffect(() => {
    if (product?.variants?.length) {
      const first = product.variants[0];
      setSelectedColor(first.color);
      setSelectedSize(first.sizes[0].size);
      setQuantity(1);
    }
  }, [product]);

  if (!isOpen) return null;

  const currentVariant = product.variants.find(
    (v) => v.color === selectedColor
  );

  const currentSize = currentVariant?.sizes.find(
    (s) => s.size === selectedSize
  );

  const maxStock = currentSize?.stock || 0;

  // ✅ SIMILAR PRODUCTS
  const similarProducts = products
    .filter((p) => {
      if (p.id === product.id) return false;
      return (
        p.category === product.category ||
        p.tags.some((tag) => product.tags.includes(tag))
      );
    })
    .slice(0, 6);

  return (
    <div className="modal-overlay">
      <div className="modal">

        <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>

        <div className="modal-content">

          {/* LEFT */}
          <div className="modal-image">
            <img src={product.images[0]} alt={product.title} />
          </div>

          {/* RIGHT */}
          <div className="modal-info">
            <h2>{product.title}</h2>
            <p className="price">KES {product.price}</p>
            <p>⭐ {product.rating}</p>
            <p>{product.description}</p>

            {/* COLOR */}
            <select
              value={selectedColor}
              onChange={(e) => {
                const color = e.target.value;
                setSelectedColor(color);
                const variant = product.variants.find(v => v.color === color);
                setSelectedSize(variant.sizes[0].size);
              }}
            >
              {product.variants.map(v => (
                <option key={v.color}>{v.color}</option>
              ))}
            </select>

            {/* SIZE */}
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
            >
              {currentVariant?.sizes.map(s => (
                <option key={s.size}>{s.size}</option>
              ))}
            </select>

            <p>{maxStock} in stock</p>

            {/* QUANTITY */}
            <div>
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              {quantity}
              <button
                onClick={() => setQuantity(q => Math.min(maxStock, q + 1))}
              >+</button>
            </div>

            <button disabled={maxStock === 0}>
              Add to Cart
            </button>

            {/* SIMILAR */}
            <h3>Similar Products</h3>
            <div className="similar-grid">
              {similarProducts.map(item => (
                <div key={item.id}>
                  <img src={item.images[0]} alt="" />
                  <p>{item.title}</p>
                  <button
                    onClick={() => {
                      setProduct(item);   // ✅ FIXED switching
                      window.scrollTo(0, 0);
                    }}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal1