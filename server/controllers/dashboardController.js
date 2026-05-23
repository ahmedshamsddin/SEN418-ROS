import { menuItems, orders } from "../data/mockData.js";

export function getDashboardStats(_req, res) {
  const totalSales = orders.reduce((sum, order) => sum + Number(order.total_amount), 0);

  return res.json({
    totalOrders: orders.length,
    totalSales: Number(totalSales.toFixed(2)),
    availableMenuItems: menuItems.filter((item) => item.availability).length,
    pendingOrders: orders.filter((order) => order.order_status === "pending").length,
    recentOrders: orders.slice(0, 6)
  });
}
