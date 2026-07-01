const promotions = [
  {
    id: 1,
    name: "Weekend Sale",
    type: "Percentage Discount",
    products: "45",
    discount: "20%",
    revenue: 35000,
    status: "Active",
    startDate: "2026-06-20",
    endDate: "2026-06-22"
  },
  {
    id: 2,
    name: "Buy 2 Get 1",
    type: "BOGO",
    products: "20",
    discount: "Buy 2 Get 1",
    revenue: 18000,
    status: "Scheduled",
    startDate: "2026-06-25",
    endDate: "2026-06-30"
  },
  {
    id: 3,
    name: "Clearance Sale",
    type: "Fixed Discount",
    products: "15",
    discount: "KES 500",
    revenue: 12000,
    status: "Expired",
    startDate: "2026-05-10",
    endDate: "2026-05-15"
  }
];

export default promotions;