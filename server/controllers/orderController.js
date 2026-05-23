import { orderItems, orders, payments } from "../data/mockData.js";

export function getOrders(_req, res) {
  return res.json(orders);
}

export function createOrder(req, res) {
  const { customer_id = null, customer_name, phone, order_type, address = "", payment_method, items = [] } = req.body;

  if (!customer_name || !phone || !order_type || !payment_method || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Customer, payment, order type, and cart items are required." });
  }

  if (order_type === "delivery" && !address) {
    return res.status(400).json({ message: "Address is required for delivery orders." });
  }

  const total = items.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity), 0);
  const orderId = orders.length ? Math.max(...orders.map((order) => order.order_id)) + 1 : 1001;
  const order = {
    order_id: orderId,
    customer_id,
    customer_name,
    phone,
    order_date: new Date().toISOString().slice(0, 10),
    order_type,
    address,
    order_status: "pending",
    total_amount: Number(total.toFixed(2))
  };

  orders.unshift(order);

  items.forEach((item) => {
    orderItems.push({
      order_item_id: orderItems.length ? Math.max(...orderItems.map((orderItem) => orderItem.order_item_id)) + 1 : 1,
      order_id: orderId,
      item_id: item.item_id,
      quantity: Number(item.quantity),
      unit_price: Number(item.price),
      subtotal: Number((Number(item.price) * Number(item.quantity)).toFixed(2))
    });
  });

  payments.unshift({
    payment_id: payments.length ? Math.max(...payments.map((payment) => payment.payment_id)) + 1 : 501,
    order_id: orderId,
    payment_method,
    payment_status: payment_method === "card" ? "paid" : "pending",
    payment_date: new Date().toISOString().slice(0, 10),
    amount: order.total_amount
  });

  return res.status(201).json({
    message: "Order placed successfully.",
    order,
    items
  });
}

export function updateOrderStatus(req, res) {
  const orderId = Number(req.params.id);
  const { status } = req.body;
  const order = orders.find((item) => item.order_id === orderId);
  if (!order) {
    return res.status(404).json({ message: "Order not found." });
  }

  order.order_status = status || order.order_status;
  return res.json(order);
}
