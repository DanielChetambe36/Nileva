const deliveries = [
  {
    trackingId: "TRK001",
    orderId: "ORD001",
    customer: "John Kamau",
    courier: "RiderX",
    vehicle: "Motorbike",
    destination: "Nairobi",
    status: "In Transit",
    eta: "2 Hours",
    deliveryCost: 250,
    currentLocation: "Westlands"
  },

  {
    trackingId: "TRK002",
    orderId: "ORD002",
    customer: "Mary Wanjiku",
    courier: "FastExpress",
    vehicle: "Van",
    destination: "Kisumu",
    status: "Delivered",
    eta: "Completed",
    deliveryCost: 450,
    currentLocation: "Delivered"
  },

  {
    trackingId: "TRK003",
    orderId: "ORD003",
    customer: "Brian Otieno",
    courier: "TradePulse Fleet",
    vehicle: "Truck",
    destination: "Mombasa",
    status: "Pending Pickup",
    eta: "Tomorrow",
    deliveryCost: 800,
    currentLocation: "Warehouse"
  }
];

export default deliveries;