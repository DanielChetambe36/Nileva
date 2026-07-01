import { useState } from "react";
import "./dynamic.css"
import {
  Trash2,
  Plus,
  ShoppingCart,
  Package,
  Palette,
  Ruler,
} from "lucide-react";

export default function DynamicShoppingList() {
  const [items, setItems] = useState([
    {
      id: 1,
      productName: "",
      quantity: 1,
      brand: "",
      size: "",
      color: "",
    },
  ]);

  // Add New Item Row
  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        productName: "",
        quantity: 1,
        brand: "",
        size: "",
        color: "",
      },
    ]);
  };

  // Delete Item Row
  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Handle Input Changes
  const handleChange = (id, field, value) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-2xl">
            <ShoppingCart className="text-blue-600" size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Custom Shopping List
            </h1>
            <p className="text-gray-500">
              Add products with preferred variants and quantities
            </p>
          </div>
        </div>
      </div>

      {/* Items List */}
      <div className="max-w-6xl mx-auto space-y-5">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-md p-5 border border-gray-100"
          >
            {/* Row Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-lg text-gray-700">
                Item #{index + 1}
              </h2>

              {items.length > 1 && (
                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-100 hover:bg-red-200 text-red-600 p-2 rounded-xl transition"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {/* Product Name */}
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                  Product Name
                </label>

                <div className="flex items-center border rounded-2xl px-3 bg-gray-50">
                  <Package className="text-gray-400" size={18} />

                  <input
                    type="text"
                    placeholder="e.g Nike Shoes"
                    value={item.productName}
                    onChange={(e) =>
                      handleChange(
                        item.id,
                        "productName",
                        e.target.value
                      )
                    }
                    className="w-full p-3 bg-transparent outline-none"
                  />
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                  Quantity
                </label>

                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    handleChange(item.id, "quantity", e.target.value)
                  }
                  className="w-full border rounded-2xl p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Brand */}
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                  Brand
                </label>

                <select
                  value={item.brand}
                  onChange={(e) =>
                    handleChange(item.id, "brand", e.target.value)
                  }
                  className="w-full border rounded-2xl p-3 bg-gray-50 outline-none focus:ring-2 focus:ring-blue-300"
                >
                  <option value="">Select Brand</option>
                  <option>Nike</option>
                  <option>Adidas</option>
                  <option>Samsung</option>
                  <option>Apple</option>
                  <option>Gucci</option>
                </select>
              </div>

              {/* Size */}
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                  Size
                </label>

                <div className="flex items-center border rounded-2xl px-3 bg-gray-50">
                  <Ruler className="text-gray-400" size={18} />

                  <select
                    value={item.size}
                    onChange={(e) =>
                      handleChange(item.id, "size", e.target.value)
                    }
                    className="w-full p-3 bg-transparent outline-none"
                  >
                    <option value="">Select Size</option>
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
                    <option>XL</option>
                    <option>XXL</option>
                  </select>
                </div>
              </div>

              {/* Color */}
              <div>
                <label className="text-sm font-semibold text-gray-600 mb-2 block">
                  Color
                </label>

                <div className="flex items-center border rounded-2xl px-3 bg-gray-50">
                  <Palette className="text-gray-400" size={18} />

                  <select
                    value={item.color}
                    onChange={(e) =>
                      handleChange(item.id, "color", e.target.value)
                    }
                    className="w-full p-3 bg-transparent outline-none"
                  >
                    <option value="">Select Color</option>
                    <option>Black</option>
                    <option>White</option>
                    <option>Blue</option>
                    <option>Red</option>
                    <option>Green</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-6">
          {/* Add Item */}
          <button
            onClick={addItem}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl shadow-md transition"
          >
            <Plus size={18} />
            Add New Item
          </button>

          {/* Submit */}
          <button
            onClick={() => console.log(items)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-2xl shadow-md transition"
          >
            Submit List
          </button>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-3xl shadow-md p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Live Preview
          </h2>

          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="border rounded-2xl p-4 bg-gray-50"
              >
                <p>
                  <span className="font-semibold">Item:</span>{" "}
                  {item.productName || "Not specified"}
                </p>

                <p>
                  <span className="font-semibold">Quantity:</span>{" "}
                  {item.quantity}
                </p>

                <p>
                  <span className="font-semibold">Brand:</span>{" "}
                  {item.brand || "Not selected"}
                </p>

                <p>
                  <span className="font-semibold">Size:</span>{" "}
                  {item.size || "Not selected"}
                </p>

                <p>
                  <span className="font-semibold">Color:</span>{" "}
                  {item.color || "Not selected"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}