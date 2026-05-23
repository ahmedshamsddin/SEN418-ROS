import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard";
import OrderTable from "../components/OrderTable";
import { api } from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSales: 0,
    availableMenuItems: 0,
    pendingOrders: 0,
    recentOrders: []
  });

  function loadStats() {
    api.getDashboardStats().then(setStats).catch(() => {});
  }

  useEffect(() => {
    loadStats();
  }, []);

  async function handleStatusChange(orderId, status) {
    await api.updateOrderStatus(orderId, status);
    loadStats();
  }

  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Admin dashboard</span>
        <h1 className="display-6 fw-bold">Restaurant overview</h1>
      </div>
      <div className="row g-4 mb-4">
        <div className="col-sm-6 col-xl-3"><DashboardCard label="Total orders" value={stats.totalOrders} tone="primary" /></div>
        <div className="col-sm-6 col-xl-3"><DashboardCard label="Total sales" value={`$${Number(stats.totalSales).toFixed(2)}`} tone="danger" /></div>
        <div className="col-sm-6 col-xl-3"><DashboardCard label="Available menu items" value={stats.availableMenuItems} tone="success" /></div>
        <div className="col-sm-6 col-xl-3"><DashboardCard label="Pending orders" value={stats.pendingOrders} tone="dark" /></div>
      </div>
      <div className="card shadow-sm">
        <div className="card-body">
        <h2 className="h4">Recent orders</h2>
        <p className="text-secondary small mb-3">Staff can update order status directly from this table.</p>
        <OrderTable orders={stats.recentOrders} onStatusChange={handleStatusChange} />
        </div>
      </div>
    </section>
  );
}
