export const admins = [
  {
    admin_id: 1,
    full_name: "Restaurant Admin",
    email: "admin@restaurant.com",
    password: "admin123",
    role: "admin"
  }
];

export const customers = [
  {
    customer_id: 1,
    full_name: "Demo Customer",
    email: "customer@restaurant.com",
    password: "customer123",
    phone: "555-0198",
    address: "24 Market Street"
  },
  {
    customer_id: 2,
    full_name: "Aylin Demir",
    email: "aylin@example.com",
    password: "demo123",
    phone: "555-0211",
    address: "8 Campus Road"
  }
];

export const categories = [
  { category_id: 1, category_name: "burgers", description: "Juicy grilled burgers and sandwiches" },
  { category_id: 2, category_name: "pizza", description: "Fresh oven-baked pizzas" },
  { category_id: 3, category_name: "drinks", description: "Cold and hot beverages" },
  { category_id: 4, category_name: "desserts", description: "Sweet treats for every meal" }
];

export const menuItems = [
  {
    item_id: 1,
    item_name: "Classic Flame Burger",
    category_id: 1,
    description: "Beef patty, cheddar, lettuce, tomato, onion, and house sauce.",
    price: 9.99,
    availability: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 2,
    item_name: "Spicy Chicken Burger",
    category_id: 1,
    description: "Crispy chicken, jalapeno slaw, pickles, and spicy mayo.",
    price: 8.75,
    availability: true,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 3,
    item_name: "Margherita Pizza",
    category_id: 2,
    description: "Mozzarella, tomato sauce, basil, and extra virgin olive oil.",
    price: 12.5,
    availability: true,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 4,
    item_name: "Pepperoni Feast",
    category_id: 2,
    description: "Loaded pepperoni, mozzarella, oregano, and rich tomato sauce.",
    price: 14.25,
    availability: true,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 5,
    item_name: "Berry Lemonade",
    category_id: 3,
    description: "House lemonade with mixed berries and fresh mint.",
    price: 3.95,
    availability: true,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 6,
    item_name: "Iced Latte",
    category_id: 3,
    description: "Espresso, cold milk, ice, and a light vanilla finish.",
    price: 4.25,
    availability: false,
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 7,
    item_name: "Chocolate Lava Cake",
    category_id: 4,
    description: "Warm chocolate cake with a molten center and vanilla cream.",
    price: 6.5,
    availability: true,
    image: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=80"
  },
  {
    item_id: 8,
    item_name: "Strawberry Cheesecake",
    category_id: 4,
    description: "Creamy cheesecake with strawberry topping and biscuit base.",
    price: 5.95,
    availability: true,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80"
  }
];

export const orders = [
  {
    order_id: 1001,
    customer_id: 1,
    customer_name: "Demo Customer",
    phone: "555-0198",
    order_date: "2026-05-17",
    order_type: "delivery",
    address: "24 Market Street",
    order_status: "pending",
    total_amount: 24.24
  },
  {
    order_id: 1002,
    customer_id: 2,
    customer_name: "Aylin Demir",
    phone: "555-0211",
    order_date: "2026-05-18",
    order_type: "pickup",
    address: "",
    order_status: "completed",
    total_amount: 18.45
  }
];

export const orderItems = [
  { order_item_id: 1, order_id: 1001, item_id: 1, quantity: 1, unit_price: 9.99, subtotal: 9.99 },
  { order_item_id: 2, order_id: 1001, item_id: 4, quantity: 1, unit_price: 14.25, subtotal: 14.25 },
  { order_item_id: 3, order_id: 1002, item_id: 3, quantity: 1, unit_price: 12.5, subtotal: 12.5 },
  { order_item_id: 4, order_id: 1002, item_id: 8, quantity: 1, unit_price: 5.95, subtotal: 5.95 }
];

export const payments = [
  {
    payment_id: 501,
    order_id: 1001,
    payment_method: "cash",
    payment_status: "pending",
    payment_date: "2026-05-17",
    amount: 24.24
  },
  {
    payment_id: 502,
    order_id: 1002,
    payment_method: "card",
    payment_status: "paid",
    payment_date: "2026-05-18",
    amount: 18.45
  }
];

export const reviews = [
  {
    review_id: 1,
    customer_id: 1,
    item_id: 1,
    rating: 5,
    comment: "Great burger and fast delivery.",
    review_date: "2026-05-15"
  }
];

export function categoryName(categoryId) {
  return categories.find((category) => category.category_id === Number(categoryId))?.category_name || "uncategorized";
}
