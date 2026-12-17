const shops = [
  {
    id: 1,
    name: "GreenMart Supermarket",
    category: "Supermarket",
    location: "Kisumu CBD",
    distance: "1.2 km",
    rating: 4.8,
    reviews: 2341,
    followers: "12.5K",
    orders: "85K",
    years: 8,
    products: 2345,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$",
    offer: "20% OFF Today",
    banner: "https://picsum.photos/900/300?random=11",
    logo: "https://picsum.photos/120?random=101",
    tags: [
      "Fresh Produce",
      "Wholesale",
      "Organic",
      "Fast Delivery"
    ],
    previewProducts: [
      { id: 1, name: "Milk", image: "https://picsum.photos/100?random=201" },
      { id: 2, name: "Bread", image: "https://picsum.photos/100?random=202" },
      { id: 3, name: "Rice", image: "https://picsum.photos/100?random=203" }
    ]
  },

  {
    id: 2,
    name: "TechZone Electronics",
    category: "Electronics",
    location: "Nairobi CBD",
    distance: "2.6 km",
    rating: 4.9,
    reviews: 1850,
    followers: "9.8K",
    orders: "34K",
    years: 6,
    products: 1750,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$$",
    offer: "Free Delivery",
    banner: "https://picsum.photos/900/300?random=12",
    logo: "https://picsum.photos/120?random=102",
    tags: [
      "Phones",
      "Laptops",
      "Accessories",
      "Official Dealer"
    ],
    previewProducts: [
      { id: 1, name: "Laptop", image: "https://picsum.photos/100?random=204" },
      { id: 2, name: "Phone", image: "https://picsum.photos/100?random=205" },
      { id: 3, name: "Earbuds", image: "https://picsum.photos/100?random=206" }
    ]
  },

  {
    id: 3,
    name: "Healthy Life Pharmacy",
    category: "Pharmacy",
    location: "Kakamega",
    distance: "850 m",
    rating: 4.7,
    reviews: 1120,
    followers: "6.2K",
    orders: "18K",
    years: 10,
    products: 1320,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$",
    offer: "10% Cashback",
    banner: "https://picsum.photos/900/300?random=13",
    logo: "https://picsum.photos/120?random=103",
    tags: ["Medicine", "Health", "24 Hours"],
    previewProducts: [
      { id: 1, name: "Vitamin C", image: "https://picsum.photos/100?random=207" },
      { id: 2, name: "Painkiller", image: "https://picsum.photos/100?random=208" },
      { id: 3, name: "Mask", image: "https://picsum.photos/100?random=209" }
    ]
  },

  {
    id: 4,
    name: "Fresh Harvest",
    category: "Greengrocer",
    location: "Eldoret",
    distance: "900 m",
    rating: 4.6,
    reviews: 840,
    followers: "3.4K",
    orders: "12K",
    years: 5,
    products: 620,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$",
    offer: "Fresh Every Morning",
    banner: "https://picsum.photos/900/300?random=14",
    logo: "https://picsum.photos/120?random=104",
    tags: ["Vegetables", "Organic", "Local Farmers"],
    previewProducts: [
      { id: 1, name: "Tomatoes", image: "https://picsum.photos/100?random=210" },
      { id: 2, name: "Cabbage", image: "https://picsum.photos/100?random=211" },
      { id: 3, name: "Carrots", image: "https://picsum.photos/100?random=212" }
    ]
  },

  {
    id: 5,
    name: "Fashion Hub",
    category: "Fashion",
    location: "Mombasa",
    distance: "3.5 km",
    rating: 4.5,
    reviews: 980,
    followers: "8.3K",
    orders: "25K",
    years: 7,
    products: 2500,
    delivery: "Available",
    open: false,
    verified: true,
    priceLevel: "$$",
    offer: "Buy 2 Get 1",
    banner: "https://picsum.photos/900/300?random=15",
    logo: "https://picsum.photos/120?random=105",
    tags: ["Men", "Women", "Shoes", "Bags"],
    previewProducts: [
      { id: 1, name: "Sneakers", image: "https://picsum.photos/100?random=213" },
      { id: 2, name: "Dress", image: "https://picsum.photos/100?random=214" },
      { id: 3, name: "Watch", image: "https://picsum.photos/100?random=215" }
    ]
  },

  {
    id: 6,
    name: "Home Comfort",
    category: "Furniture",
    location: "Nakuru",
    distance: "5 km",
    rating: 4.7,
    reviews: 760,
    followers: "4.2K",
    orders: "11K",
    years: 9,
    products: 850,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$$",
    offer: "Free Assembly",
    banner: "https://picsum.photos/900/300?random=16",
    logo: "https://picsum.photos/120?random=106",
    tags: ["Furniture", "Home Decor", "Office"],
    previewProducts: [
      { id: 1, name: "Chair", image: "https://picsum.photos/100?random=216" },
      { id: 2, name: "Desk", image: "https://picsum.photos/100?random=217" },
      { id: 3, name: "Sofa", image: "https://picsum.photos/100?random=218" }
    ]
  },

  {
    id: 7,
    name: "Quick Hardware",
    category: "Hardware",
    location: "Kisii",
    distance: "2 km",
    rating: 4.4,
    reviews: 690,
    followers: "2.8K",
    orders: "9K",
    years: 11,
    products: 1900,
    delivery: "Pickup Only",
    open: true,
    verified: true,
    priceLevel: "$$",
    offer: "Builder Discounts",
    banner: "https://picsum.photos/900/300?random=17",
    logo: "https://picsum.photos/120?random=107",
    tags: ["Tools", "Construction", "Paint"],
    previewProducts: [
      { id: 1, name: "Hammer", image: "https://picsum.photos/100?random=219" },
      { id: 2, name: "Drill", image: "https://picsum.photos/100?random=220" },
      { id: 3, name: "Paint", image: "https://picsum.photos/100?random=221" }
    ]
  },

  {
    id: 8,
    name: "Beauty World",
    category: "Beauty",
    location: "Nairobi West",
    distance: "1.8 km",
    rating: 4.8,
    reviews: 1320,
    followers: "7.1K",
    orders: "21K",
    years: 6,
    products: 1500,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$",
    offer: "15% OFF Cosmetics",
    banner: "https://picsum.photos/900/300?random=18",
    logo: "https://picsum.photos/120?random=108",
    tags: ["Skincare", "Makeup", "Perfume"],
    previewProducts: [
      { id: 1, name: "Lipstick", image: "https://picsum.photos/100?random=222" },
      { id: 2, name: "Perfume", image: "https://picsum.photos/100?random=223" },
      { id: 3, name: "Cream", image: "https://picsum.photos/100?random=224" }
    ]
  },

  {
    id: 9,
    name: "Book Haven",
    category: "Bookstore",
    location: "Thika",
    distance: "4 km",
    rating: 4.6,
    reviews: 570,
    followers: "2.5K",
    orders: "7K",
    years: 12,
    products: 4300,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$",
    offer: "Student Discounts",
    banner: "https://picsum.photos/900/300?random=19",
    logo: "https://picsum.photos/120?random=109",
    tags: ["Books", "Stationery", "School"],
    previewProducts: [
      { id: 1, name: "Notebook", image: "https://picsum.photos/100?random=225" },
      { id: 2, name: "Novel", image: "https://picsum.photos/100?random=226" },
      { id: 3, name: "Pens", image: "https://picsum.photos/100?random=227" }
    ]
  },

  {
    id: 10,
    name: "Auto Parts Kenya",
    category: "Auto Parts",
    location: "Nakuru",
    distance: "7 km",
    rating: 4.5,
    reviews: 460,
    followers: "3.9K",
    orders: "13K",
    years: 14,
    products: 2800,
    delivery: "Available",
    open: true,
    verified: true,
    priceLevel: "$$$",
    offer: "Free Installation",
    banner: "https://picsum.photos/900/300?random=20",
    logo: "https://picsum.photos/120?random=110",
    tags: ["Car Parts", "Tyres", "Accessories"],
    previewProducts: [
      { id: 1, name: "Battery", image: "https://picsum.photos/100?random=228" },
      { id: 2, name: "Tyre", image: "https://picsum.photos/100?random=229" },
      { id: 3, name: "Oil", image: "https://picsum.photos/100?random=230" }
    ]
  },

  ...Array.from({ length: 5 }, (_, index) => ({
    id: index + 11,
    name: `TradePulse Store ${index + 11}`,
    category: [
      "Supermarket",
      "Wholesale",
      "Electronics",
      "Fashion",
      "Home & Living"
    ][index],
    location: [
      "Bungoma",
      "Busia",
      "Machakos",
      "Nyeri",
      "Meru"
    ][index],
    distance: `${index + 2} km`,
    rating: (4.4 + index * 0.1).toFixed(1),
    reviews: 500 + index * 100,
    followers: `${4 + index}K`,
    orders: `${15 + index * 5}K`,
    years: 5 + index,
    products: 1000 + index * 350,
    delivery: "Available",
    open: index % 2 === 0,
    verified: true,
    priceLevel: ["$", "$$", "$$$"][index % 3],
    offer: "Special Weekend Deals",
    banner: `https://picsum.photos/900/300?random=${30 + index}`,
    logo: `https://picsum.photos/120?random=${120 + index}`,
    tags: [
      "Verified",
      "Top Rated",
      "Fast Delivery"
    ],
    previewProducts: [
      {
        id: 1,
        name: "Product A",
        image: `https://picsum.photos/100?random=${300 + index}`
      },
      {
        id: 2,
        name: "Product B",
        image: `https://picsum.photos/100?random=${310 + index}`
      },
      {
        id: 3,
        name: "Product C",
        image: `https://picsum.photos/100?random=${320 + index}`
      }
    ]
  }))
];

export default shops;