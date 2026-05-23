const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || "Request failed.");
  }

  return data;
}

export const api = {
  login: (payload) => request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  getCategories: () => request("/categories"),
  addCategory: (payload) => request("/categories", { method: "POST", body: JSON.stringify(payload) }),
  updateCategory: (id, payload) => request(`/categories/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteCategory: (id) => request(`/categories/${id}`, { method: "DELETE" }),
  getMenu: (params = {}) => {
    const query = new URLSearchParams(
      Object.entries(params).filter(([, value]) => value && value !== "all")
    ).toString();
    return request(`/menu${query ? `?${query}` : ""}`);
  },
  addMenuItem: (payload) => request("/menu", { method: "POST", body: JSON.stringify(payload) }),
  updateMenuItem: (id, payload) => request(`/menu/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteMenuItem: (id) => request(`/menu/${id}`, { method: "DELETE" }),
  getOrders: () => request("/orders"),
  createOrder: (payload) => request("/orders", { method: "POST", body: JSON.stringify(payload) }),
  updateOrderStatus: (id, status) =>
    request(`/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }),
  getDashboardStats: () => request("/dashboard/stats"),
  getCustomers: () => request("/customers"),
  getPayments: () => request("/payments")
};
