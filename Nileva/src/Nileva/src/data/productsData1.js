const productsData1 = [
     {
    id: 1,
    title: "AlphaPhone X200",
    price: 39900,
    old: 49900,
    rating: 4.8,
    category: "Phones",
    tags: ["bestseller", "warranty"],
    description: "Pocket-friendly flagship with excellent camera.",
    images: ["📱"],
    variants: [
      {
        color: "Black",
        sizes: [
          { size: "128GB", stock: 3 },
          { size: "256GB", stock: 2 }
        ]
      },
      {
        color: "Silver",
        sizes: [
          { size: "128GB", stock: 0 },
          { size: "256GB", stock: 5 }
        ]
      }
    ]
  },

  {
    id: 2,
    title: "Studio Buds Pro",
    price: 8900,
    old: 11900,
    rating: 4.6,
    category: "Audio",
    tags: ["discount"],
    description: "Active noise-cancelling earbuds.",
    images: ["🎧"],
    variants: [
      {
        color: "Black",
        sizes: [{ size: "Standard", stock: 7 }]
      },
      {
        color: "White",
        sizes: [{ size: "Standard", stock: 5 }]
      }
    ]
  },

  {
    id: 3,
    title: "Pro Laptop 14\"",
    price: 128000,
    old: 0,
    rating: 4.9,
    category: "Computing",
    tags: ["new"],
    description: "Lightweight laptop for pros.",
    images: ["💻"],
    variants: [
      {
        color: "Gray",
        sizes: [
          { size: "8GB/256GB", stock: 1 },
          { size: "16GB/512GB", stock: 1 }
        ]
      }
    ]
  },

  {
    id: 4,
    title: "USB-C Fast Charger",
    price: 1200,
    old: 0,
    rating: 4.4,
    category: "Accessories",
    tags: [],
    description: "30W fast charger, compact.",
    images: ["🔌"],
    variants: [
      {
        color: "White",
        sizes: [{ size: "30W", stock: 40 }]
      }
    ]
  },

  {
    id: 5,
    title: "Gamer Mouse V7",
    price: 2500,
    old: 3499,
    rating: 4.2,
    category: "Gaming",
    tags: ["discount"],
    description: "High-precision mouse with RGB.",
    images: ["🖱️"],
    variants: [
      {
        color: "Black",
        sizes: [{ size: "Standard", stock: 0 }]
      }
    ]
  },

  {
    id: 6,
    title: "Portable Speaker 20W",
    price: 4500,
    old: 5900,
    rating: 4.5,
    category: "Audio",
    tags: ["popular"],
    description: "Waterproof Bluetooth speaker.",
    images: ["🔊"],
    variants: [
      {
        color: "Black",
        sizes: [{ size: "20W", stock: 5 }]
      },
      {
        color: "Blue",
        sizes: [{ size: "20W", stock: 3 }]
      }
    ]
  },

  {
    id: 7,
    title: "Premium Cooking Oil",
    price: 320,
    old: 400,
    rating: 4.7,
    category: "Groceries",
    tags: ["bestseller", "discount"],
    description: "Refined sunflower cooking oil.",
    images: ["🛢️"],
    variants: [
      {
        color: "Default",
        sizes: [
          { size: "500ml", stock: 10 },
          { size: "1L", stock: 8 },
          { size: "2L", stock: 5 },
          { size: "5L", stock: 2 }
        ]
      }
    ]
  },

  {
    id: 8,
    title: "Men's Casual Sneakers",
    price: 3500,
    old: 4500,
    rating: 4.3,
    category: "Fashion",
    tags: ["popular"],
    description: "Comfortable everyday sneakers.",
    images: ["👟"],
    variants: [
      {
        color: "Black",
        sizes: [
          { size: "40", stock: 3 },
          { size: "41", stock: 4 }
        ]
      },
      {
        color: "White",
        sizes: [
          { size: "42", stock: 5 },
          { size: "43", stock: 3 }
        ]
      }
    ]
  },

  {
    id: 9,
    title: "Smart LED TV 43\"",
    price: 28500,
    old: 32000,
    rating: 4.6,
    category: "Electronics",
    tags: ["new", "warranty"],
    description: "Smart TV with streaming apps.",
    images: ["📺"],
    variants: [
      {
        color: "Black",
        sizes: [
          { size: "43-inch", stock: 4 },
          { size: "50-inch", stock: 2 }
        ]
      }
    ]
  }
]

export default productsData1;