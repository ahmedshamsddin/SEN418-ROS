import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", password: "", address: "" });
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!form.full_name || !form.email.includes("@") || !form.phone || form.password.length < 6) {
      setError("Complete all fields. Password must be at least 6 characters.");
      return;
    }

    try {
      await register(form);
      navigate("/menu");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="container py-5 narrow">
      <div className="card shadow-sm">
        <div className="card-body p-4">
        <span className="text-uppercase fw-bold text-primary small">New customer</span>
        <h1>Register</h1>
        {error ? <p className="alert alert-danger">{error}</p> : null}
        <form onSubmit={handleSubmit}>
          <label className="form-label">Name</label>
          <input className="form-control" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          <label className="form-label mt-3">Email</label>
          <input className="form-control" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="form-label mt-3">Phone</label>
          <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <label className="form-label mt-3">Address</label>
          <input className="form-control" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <label className="form-label mt-3">Password</label>
          <input className="form-control" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn btn-primary w-100 mt-3" type="submit">Create Account</button>
        </form>
        <p className="text-center mt-3 mb-0">Already registered? <Link to="/login">Login</Link></p>
        </div>
      </div>
    </section>
  );
}
