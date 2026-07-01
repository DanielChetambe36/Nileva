export default function ProductWireframePage() {
  const retailers = [
    {
      name: "Shop One",
      price: "$45",
      stock: "In Stock",
      location: "Nairobi CBD",
      delivery: "2 hrs",
    },
    {
      name: "Shop Two",
      price: "$42",
      stock: "Low Stock",
      location: "Westlands",
      delivery: "1 hr",
    },
    {
      name: "Shop Three",
      price: "$47",
      stock: "In Stock",
      location: "Kasarani",
      delivery: "3 hrs",
    },
    {
      name: "Shop Four",
      price: "$44",
      stock: "Restocking",
      location: "Kilimani",
      delivery: "4 hrs",
    },
  ];

  const similarProducts = [
    "Wireless Headphones",
    "Gaming Mouse",
    "Bluetooth Speaker",
    "Smart Watch",
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl rounded-3xl bg-white p-4 shadow-xl md:p-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Side */}
          <div className="space-y-4">
            {/* Product Image */}
            <div className="flex h-[340px] items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 text-center text-2xl font-semibold text-slate-400">
              Product Image
            </div>

            {/* Color / Size / CTA */}
            <div className="flex flex-wrap gap-3">
              <select className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                <option>Select Color</option>
                <option>Black</option>
                <option>Blue</option>
                <option>White</option>
              </select>

              <select className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500">
                <option>Select Size</option>
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>

              <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                Add To Cart
              </button>
            </div>

            {/* Preview Screen */}
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 text-lg font-semibold text-slate-700">
                Product Preview / AR View
              </div>

              <div className="flex h-[260px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-center text-slate-400">
                Live Product Preview Screen
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="space-y-5">
            {/* Product Details */}
            <div className="rounded-3xl border border-slate-200 p-5 shadow-sm">
              <div className="space-y-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-800">
                    Product Name
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Premium electronic gadget for modern users.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700">
                    ⭐ 4.8 Ratings
                  </div>

                  <div className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                    In Stock
                  </div>
                </div>

                <div className="text-4xl font-bold text-blue-600">
                  $299
                </div>

                <div>
                  <h2 className="mb-2 text-lg font-semibold text-slate-700">
                    Product Details
                  </h2>

                  <p className="leading-7 text-slate-600">
                    This product combines performance, durability, and a
                    beautiful modern design. Built for both everyday and
                    professional use with excellent battery life and reliable
                    connectivity.
                  </p>
                </div>
              </div>
            </div>

            {/* About Item */}
            <div className="rounded-3xl border border-slate-200 p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-800">
                  About This Item
                </h2>

                <button className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-black">
                  Save
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Material</div>
                  <div className="mt-1 font-semibold text-slate-800">
                    Premium Build
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Warranty</div>
                  <div className="mt-1 font-semibold text-slate-800">
                    12 Months
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Shipping</div>
                  <div className="mt-1 font-semibold text-slate-800">
                    Free Delivery
                  </div>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="text-sm text-slate-500">Category</div>
                  <div className="mt-1 font-semibold text-slate-800">
                    Electronics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Retailer List */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-2xl font-bold text-slate-800">
              Retailer List
            </h2>

            <select className="rounded-xl border border-slate-300 px-4 py-2 outline-none focus:border-blue-500">
              <option>Sort By</option>
              <option>Lowest Price</option>
              <option>Nearest Shop</option>
              <option>Fastest Delivery</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full overflow-hidden rounded-2xl">
              <thead className="bg-slate-100 text-left text-sm uppercase text-slate-600">
                <tr>
                  <th className="px-4 py-4">Shop Name</th>
                  <th className="px-4 py-4">Price</th>
                  <th className="px-4 py-4">Stock</th>
                  <th className="px-4 py-4">Location</th>
                  <th className="px-4 py-4">Delivery</th>
                  <th className="px-4 py-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {retailers.map((shop, index) => (
                  <tr
                    key={index}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-4 font-semibold text-slate-700">
                      {shop.name}
                    </td>
                    <td className="px-4 py-4">{shop.price}</td>
                    <td className="px-4 py-4">{shop.stock}</td>
                    <td className="px-4 py-4">{shop.location}</td>
                    <td className="px-4 py-4">{shop.delivery}</td>
                    <td className="px-4 py-4">
                      <button className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                        Order Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Similar Items */}
        <div className="mt-8">
          <h2 className="mb-5 text-2xl font-bold text-slate-800">
            Similar Items
          </h2>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {similarProducts.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex h-32 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  Product {index + 1}
                </div>

                <div className="font-semibold text-slate-700">{item}</div>

                <div className="mt-2 text-lg font-bold text-blue-600">
                  $99
                </div>

                <button className="mt-4 w-full rounded-xl bg-slate-900 py-2 text-sm font-medium text-white hover:bg-black">
                  View Product
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
