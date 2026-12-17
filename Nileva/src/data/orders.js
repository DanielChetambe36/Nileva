const Orders =[
     {
      id: 101,
      customer: "John",
      status: "incoming",
      address: "12 Main Street",
      items: [
        { item: "Milk", brand: "BrandA", qty: 2 },
        { item: "Sugar", brand: "BrandB", qty: 1 }
      ]
    },

    {
      id: 102,
      customer: "Mary",
      status: "incoming",
      address: "45 Green Road",
      items: [
        { item: "Rice", brand: "BrandC", qty: 5 }
      ]
    },

    {
      id: 108,
      customer: "Frank",
      status: "incoming",
      address: "67 Birch Blvd",
      items: [
        { item: "Milk", brand: "BrandB", qty: 1 },
        { item: "Sugar", brand: "BrandA", qty: 2 }
      ]
    }
]

export default Orders