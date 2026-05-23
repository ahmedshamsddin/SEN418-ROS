import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

function readStoredCart() {
  try {
    const stored = localStorage.getItem("ros_cart");
    const parsed = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem("ros_cart");
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readStoredCart);

  function save(nextItems) {
    setCartItems(nextItems);
    localStorage.setItem("ros_cart", JSON.stringify(nextItems));
  }

  function addToCart(item) {
    const existing = cartItems.find((cartItem) => cartItem.item_id === item.item_id);
    const nextItems = existing
      ? cartItems.map((cartItem) =>
          cartItem.item_id === item.item_id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        )
      : [...cartItems, { ...item, quantity: 1 }];
    save(nextItems);
  }

  function updateQuantity(itemId, quantity) {
    const nextQuantity = Math.max(1, Number(quantity));
    save(cartItems.map((item) => (item.item_id === itemId ? { ...item, quantity: nextQuantity } : item)));
  }

  function removeFromCart(itemId) {
    save(cartItems.filter((item) => item.item_id !== itemId));
  }

  function clearCart() {
    save([]);
  }

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const serviceFee = cartItems.length ? 1.5 : 0;
    return {
      subtotal: Number(subtotal.toFixed(2)),
      serviceFee,
      total: Number((subtotal + serviceFee).toFixed(2)),
      count: cartItems.reduce((sum, item) => sum + item.quantity, 0)
    };
  }, [cartItems]);

  const value = { cartItems, addToCart, updateQuantity, removeFromCart, clearCart, totals };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
