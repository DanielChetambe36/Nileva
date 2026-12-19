// inventoryData.js

const inventoryData = [
  {
    id: 1,
    sku: "TP001",
    image: "https://via.placeholder.com/60",
    name: "Sugar",
    category: "Food",
    supplier: "Mumias",
    quantity: 50,
    reorderLevel: 10,
    costPrice: 100,
    sellingPrice: 140,
    status: "In Stock"
  },

  {
    id: 2,
    sku: "TP002",
    image: "https://via.placeholder.com/60",
    name: "Milk",
    category: "Dairy",
    supplier: "Brookside",
    quantity: 3,
    reorderLevel: 10,
    costPrice: 60,
    sellingPrice: 90,
    status: "Low Stock"
  },

  {
    id: 3,
    sku: "TP003",
    image: "https://via.placeholder.com/60",
    name: "Bread",
    category: "Bakery",
    supplier: "Supa Loaf",
    quantity: 0,
    reorderLevel: 10,
    costPrice: 50,
    sellingPrice: 80,
    status: "Out Of Stock"
  }
];

export default inventoryData;

/** Ideal 
 * InventoryItem
{
    id,
    sku,
    barcode,

    productName,
    description,
    category,
    brand,

    supplierId,

    costPrice,
    sellingPrice,

    quantity,

    reorderLevel,
    maxStockLevel,

    stockValue,

    expiryDate,

    warehouseLocation,

    lastRestockedDate,
    lastSoldDate,

    inventoryStatus,

    createdAt,
    updatedAt
} */