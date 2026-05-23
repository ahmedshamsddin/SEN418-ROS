import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.email.includes("@") || form.password.length < 4) {
      setError("Enter a valid email and password.");
      return;
    }

    try {
      const user = await login(form);
      navigate(user.role === "admin" ? "/dashboard" : "/menu");
    } catch (err) {
      setError(err.message);
    }
  }

  function fillDemo(type) {
    setForm(
      type === "admin"
        ? { email: "admin@restaurant.com", password: "admin123" }
        : { email: "customer@restaurant.com", password: "customer123" }
    );
  }

  return (
    <section className="container py-5 narrow">
      <div className="card shadow-sm">
        <div className="card-body p-4">
        <span className="text-uppercase fw-bold text-primary small">Welcome back</span>
        <h1>Login</h1>
        {error ? <p className="alert alert-danger">{error}</p> : null}
        <form onSubmit={handleSubmit}>
          <label className="form-label">Email</label>
          <input className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="form-label mt-3">Password</label>
          <input className="form-control" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn btn-primary w-100 mt-3" type="submit">Login</button>
        </form>
        <div className="row g-2 mt-2">
          <div className="col-sm-6"><button className="btn btn-outline-dark w-100" type="button" onClick={() => fillDemo("customer")}>Use customer demo</button></div>
          <div className="col-sm-6"><button className="btn btn-outline-dark w-100" type="button" onClick={() => fillDemo("admin")}>Use admin demo</button></div>
        </div>
        <p className="text-center mt-3 mb-0">No account? <Link to="/register">Create one</Link></p>
        </div>
      </div>
    </section>
  );
}
