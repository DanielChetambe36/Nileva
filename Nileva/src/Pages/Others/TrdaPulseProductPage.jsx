export default function TradePulseProductPage() {
  const shops = [
    {
      id: 1,
      name: "Shop One",
      price: "KES 12,500",
      stock: "In Stock",
      delivery: "Today",
      location: "Bungoma",
    },
    {
      id: 2,
      name: "Shop Two",
      price: "KES 12,900",
      stock: "Low Stock",
      delivery: "1 Day",
      location: "Kisumu",
    },
    {
      id: 3,
      name: "Shop Three",
      price: "KES 13,100",
      stock: "In Stock",
      delivery: "2 Days",
      location: "Nairobi",
    },
    {
      id: 4,
      name: "Shop Four",
      price: "KES 12,700",
      stock: "In Stock",
      delivery: "Today",
      location: "Eldoret",
    },
  ];

  const similarProducts = [
    {
      id: 1,
      name: "Wireless Earbuds",
      price: "KES 4,500",
      image: "🎧",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "KES 7,800",
      image: "⌚",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: "KES 6,200",
      image: "🔊",
    },
    {
      id: 4,
      name: "Gaming Mouse",
      price: "KES 2,900",
      image: "🖱️",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-6 shadow-2xl">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Product Image */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <div className="flex h-[420px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white text-8xl">
              📱
            </div>

            {/* CTA Buttons */}
            <div className="mt-5 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:scale-105">
                Choose Size
              </button>

              <button className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:scale-105">
                AR Monitoring
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Samsung Galaxy A55
                </h1>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-yellow-500">★★★★★</span>
                  <span className="text-sm text-slate-500">
                    4.8 Ratings
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                Electronics
              </div>
            </div>

            <div className="mt-5">
              <p className="text-4xl font-extrabold text-emerald-600">
                KES 45,000
              </p>
              <p className="mt-1 text-sm text-slate-400 line-through">
                KES 52,000
              </p>
            </div>

            {/* Color Selection */}
            <div className="mt-6">
              <h3 className="mb-3 text-sm font-semibold text-slate-700">
                Available Colors
              </h3>

              <div className="flex gap-3">
                <button className="h-10 w-10 rounded-full border-4 border-white bg-black shadow-lg" />
                <button className="h-10 w-10 rounded-full border-4 border-white bg-blue-500 shadow-lg" />
                <button className="h-10 w-10 rounded-full border-4 border-white bg-emerald-500 shadow-lg" />
                <button className="h-10 w-10 rounded-full border-4 border-white bg-purple-500 shadow-lg" />
              </div>
            </div>

            {/* About Product */}
            <div className="mt-8 rounded-2xl bg-slate-50 p-5">
              <h2 className="mb-3 text-xl font-bold text-slate-900">
                About this item
              </h2>

              <ul className="space-y-3 text-sm leading-7 text-slate-600">
                <li>• 8GB RAM with 256GB storage capacity</li>
                <li>• AI-powered camera optimization</li>
                <li>• Long-lasting 5000mAh battery</li>
                <li>• 5G ultra-fast connectivity</li>
                <li>• Secure biometric fingerprint unlock</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-4">
              <button className="rounded-2xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105">
                Add to Cart
              </button>

              <button className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
                Buy Now
              </button>

              <button className="rounded-2xl border border-slate-300 px-4 py-3 text-xl transition hover:bg-slate-100">
                ❤️
              </button>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Preview Screen */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Product Preview
              </h2>

              <button className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white">
                Full Screen
              </button>
            </div>

            <div className="flex h-[340px] items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-7xl">
              📦
            </div>
          </div>

          {/* Retailer List */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold text-slate-900">
                Retailer List
              </h2>

              <select className="rounded-2xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-emerald-500">
                <option>Sort by Lowest Price</option>
                <option>Sort by Rating</option>
                <option>Sort by Distance</option>
              </select>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-100 text-left text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Shop Name</th>
                    <th className="px-4 py-3">Price</th>
                    <th className="px-4 py-3">Stock</th>
                    <th className="px-4 py-3">Delivery</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {shops.map((shop) => (
                    <tr
                      key={shop.id}
                      className="border-t border-slate-200 hover:bg-slate-50"
                    >
                      <td className="px-4 py-4 font-medium text-slate-800">
                        {shop.name}
                      </td>

                      <td className="px-4 py-4 text-emerald-600">
                        {shop.price}
                      </td>

                      <td className="px-4 py-4">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {shop.stock}
                        </span>
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {shop.delivery}
                      </td>

                      <td className="px-4 py-4 text-slate-600">
                        {shop.location}
                      </td>

                      <td className="px-4 py-4">
                        <button className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:scale-105">
                          Order
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Location CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-slate-50 p-4">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  Enable location browsing
                </p>
                <p className="text-xs text-slate-500">
                  Find the nearest available retailer around you.
                </p>
              </div>

              <button className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:scale-105">
                Place Order Online
              </button>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        <div className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Similar Items
            </h2>

            <button className="text-sm font-semibold text-emerald-600 hover:underline">
              View More
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similarProducts.map((product) => (
              <div
                key={product.id}
                className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-40 items-center justify-center rounded-2xl bg-slate-100 text-6xl">
                  {product.image}
                </div>

                <div className="mt-4">
                  <h3 className="font-bold text-slate-900">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-lg font-extrabold text-emerald-600">
                    {product.price}
                  </p>
                </div>

                <button className="mt-4 w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-black">
                  Quick View
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
