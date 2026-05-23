export const categories = [
  { id: "all", label: "All" },
  { id: "burgers", label: "Burgers" },
  { id: "pizza", label: "Pizza" },
  { id: "drinks", label: "Drinks" },
  { id: "desserts", label: "Desserts" }
];

export const categoryOptions = [
  { category_id: 1, category_name: "burgers" },
  { category_id: 2, category_name: "pizza" },
  { category_id: 3, category_name: "drinks" },
  { category_id: 4, category_name: "desserts" }
];

export const fallbackMenu = [
  {
    item_id: 1,
    item_name: "Classic Flame Burger",
    category_id: 1,
    category: "burgers",
    description: "Beef patty, cheddar, lettuce, tomato, onion, and house sauce.",
    price: 9.99,
    availability: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 3,
    item_name: "Margherita Pizza",
    category_id: 2,
    category: "pizza",
    description: "Mozzarella, tomato sauce, basil, and extra virgin olive oil.",
    price: 12.5,
    availability: true,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 5,
    item_name: "Berry Lemonade",
    category_id: 3,
    category: "drinks",
    description: "House lemonade with mixed berries and fresh mint.",
    price: 3.95,
    availability: true,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 7,
    item_name: "Chocolate Lava Cake",
    category_id: 4,
    category: "desserts",
    description: "Warm chocolate cake with a molten center and vanilla cream.",
    price: 6.5,
    availability: true,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80"
  }
];
