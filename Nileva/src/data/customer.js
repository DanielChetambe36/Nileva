const customers = [
  {
    id: "C001",
    name: "John Kamau",
    email: "john@gmail.com",
    phone: "0700123456",
    status: "Active",
    location: "Nairobi",
    joined: "2025-01-15",

    totalOrders: 34,
    totalSpent: 56000,
    averageOrder: 1650,

    loyaltyPoints: 1240,
    membership: "Gold",

    favoriteCategory: "Beverages",

    recentOrders: [
      {
        id: "ORD001",
        date: "Today",
        items: 4,
        total: 2500
      },
      {
        id: "ORD002",
        date: "Yesterday",
        items: 2,
        total: 1400
      }
    ]
  },

  {
    id: "C002",
    name: "Mary Akinyi",
    email: "mary@gmail.com",
    phone: "0712123456",
    status: "Active",
    location: "Kisumu",
    joined: "2025-04-10",

    totalOrders: 12,
    totalSpent: 18000,
    averageOrder: 1500,

    loyaltyPoints: 600,
    membership: "Silver",

    favoriteCategory: "Snacks",

    recentOrders: [
      {
        id: "ORD010",
        date: "Last Week",
        items: 3,
        total: 1800
      }
    ]
  }
];

export default customers;