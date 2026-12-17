const sampleChats = [
     {
    id: 1,
    title: "Order Update",
    preview: "Your order #1234 has been shipped.",
    time: "2 min",
    unread: 1,
    messages: [
      { sender: "system", text: "Your order has been shipped." },
      { sender: "user", text: "Thanks!" },
      { sender: "system", text: "We will notify you on delivery." }
    ]
  },
  {
    id: 2,
    title: "Low Stock Alert",
    preview: "Smartphone X Pro is almost out of stock.",
    time: "10 min",
    unread: 2,
    messages: [
      { sender: "system", text: "Stock is low (3 left)." },
      { sender: "user", text: "I will restock soon." }
    ]
  },
  {
    id: 3,
    title: "Flash Sale 🔥",
    preview: "30% discount on selected items.",
    time: "1 hr",
    unread: 0,
    messages: [
      { sender: "system", text: "Flash sale is live now!" }
    ]
  }
]

export default sampleChats;