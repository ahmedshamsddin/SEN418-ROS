import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { api } from "../services/api";

export default function CartOrder() {
  const { user } = useAuth();
  const { cartItems, totals, updateQuantity, removeFromCart, clearCart } = useCart();
  const [form, setForm] = useState({
    customer_name: user?.full_name || "",
    phone: user?.phone || "",
    order_type: "delivery",
    address: user?.address || "",
    payment_method: "cash"
  });
  const [error, setError] = useState("");
  const [summary, setSummary] = useState(null);

  async function submitOrder(event) {
    event.preventDefault();
    setError("");
    if (!cartItems.length) return setError("Your cart is empty.");
    if (!form.customer_name || !form.phone) return setError("Name and phone are required.");
    if (form.order_type === "delivery" && !form.address) return setError("Address is required for delivery.");

    try {
      const payload = {
        ...form,
        customer_id: user?.id || null,
        items: cartItems.map((item) => ({ item_id: item.item_id, price: item.price, quantity: item.quantity }))
      };
      const data = await api.createOrder(payload);
      setSummary({ ...data.order, items: [...cartItems] });
      clearCart();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Cart / Order</span>
        <h1 className="display-6 fw-bold">Review and place order</h1>
      </div>
      {summary ? (
        <div className="alert alert-success">
          <span className="badge text-bg-success">Success</span>
          <h2>Order #{summary.order_id} placed</h2>
          <p>{summary.customer_name}, your {summary.order_type} order total is ${Number(summary.total_amount).toFixed(2)}.</p>
        </div>
      ) : null}
      <div className="row g-4">
        <div className="col-lg-7">
        <div className="card shadow-sm">
          <div className="card-body">
          <h2 className="h4">Selected items</h2>
          {cartItems.length === 0 ? <p>Your cart is empty. Add meals from the menu.</p> : null}
          {cartItems.map((item) => (
            <div className="d-flex flex-wrap align-items-center gap-3 py-3 border-bottom" key={item.item_id}>
              <img className="cart-thumb" src={item.image} alt={item.item_name} />
              <div className="me-auto">
                <strong>{item.item_name}</strong>
                <small className="d-block text-secondary">${Number(item.price).toFixed(2)} each</small>
              </div>
              <div className="btn-group" role="group" aria-label={`${item.item_name} quantity`}>
                <button className="btn btn-outline-dark" type="button" onClick={() => updateQuantity(item.item_id, item.quantity - 1)}>-</button>
                <span className="btn btn-outline-dark disabled">{item.quantity}</span>
                <button className="btn btn-outline-dark" type="button" onClick={() => updateQuantity(item.item_id, item.quantity + 1)}>+</button>
              </div>
              <button className="btn btn-link text-danger" type="button" onClick={() => removeFromCart(item.item_id)}>Remove</button>
            </div>
          ))}
          <div className="list-group list-group-flush mt-3">
            <span className="list-group-item d-flex justify-content-between px-0">Subtotal <strong>${totals.subtotal.toFixed(2)}</strong></span>
            <span className="list-group-item d-flex justify-content-between px-0">Service fee <strong>${totals.serviceFee.toFixed(2)}</strong></span>
            <span className="list-group-item d-flex justify-content-between px-0 fs-5">Total <strong>${totals.total.toFixed(2)}</strong></span>
          </div>
          </div>
        </div>
        </div>
        <div className="col-lg-5">
        <div className="card shadow-sm">
          <div className="card-body">
          <h2 className="h4">Order details</h2>
          {error ? <p className="alert alert-danger">{error}</p> : null}
          <form onSubmit={submitOrder}>
            <label className="form-label">Customer name</label>
            <input className="form-control" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} />
            <label className="form-label mt-3">Phone</label>
            <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <label className="form-label mt-3">Order type</label>
            <select className="form-select" value={form.order_type} onChange={(e) => setForm({ ...form, order_type: e.target.value })}>
              <option value="delivery">Delivery</option>
              <option value="pickup">Pickup</option>
              <option value="dine-in">Dine-in</option>
            </select>
            {form.order_type === "delivery" ? (
              <>
                <label className="form-label mt-3">Address</label>
                <textarea className="form-control" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              </>
            ) : null}
            <label className="form-label mt-3">Payment method</label>
            <select className="form-select" value={form.payment_method} onChange={(e) => setForm({ ...form, payment_method: e.target.value })}>
              <option value="cash">Cash</option>
              <option value="card">Card</option>
            </select>
            <button className="btn btn-primary w-100 mt-3" type="submit">Submit Order</button>
          </form>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
