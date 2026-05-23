import { admins, customers } from "../data/mockData.js";

export function register(req, res) {
  const { full_name, email, password, phone, address = "" } = req.body;

  if (!full_name || !email || !password || !phone) {
    return res.status(400).json({ message: "Name, email, phone, and password are required." });
  }

  const exists = [...admins, ...customers].some((user) => user.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  const customer = {
    customer_id: customers.length ? Math.max(...customers.map((item) => item.customer_id)) + 1 : 1,
    full_name,
    email,
    password,
    phone,
    address
  };

  customers.push(customer);
  return res.status(201).json({
    message: "Registration successful.",
    user: { id: customer.customer_id, full_name, email, phone, role: "customer" }
  });
}

export function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const admin = admins.find((user) => user.email === email && user.password === password);
  if (admin) {
    return res.json({
      message: "Login successful.",
      user: { id: admin.admin_id, full_name: admin.full_name, email: admin.email, role: "admin" }
    });
  }

  const customer = customers.find((user) => user.email === email && user.password === password);
  if (customer) {
    return res.json({
      message: "Login successful.",
      user: {
        id: customer.customer_id,
        full_name: customer.full_name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        role: "customer"
      }
    });
  }

  return res.status(401).json({ message: "Invalid email or password." });
}
