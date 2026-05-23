import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, isAdmin } = useAuth();

  if (!user || !isAdmin) {
    return (
      <section className="container py-5 narrow">
        <div className="card shadow-sm">
          <div className="card-body p-4">
          <span className="badge text-bg-danger">Admin only</span>
          <h1>Staff access required</h1>
          <p>Please login with the demo admin account to view this management area.</p>
          <p><strong>Email:</strong> admin@restaurant.com<br /><strong>Password:</strong> admin123</p>
          <Link className="btn btn-primary" to="/login">Go to Login</Link>
          </div>
        </div>
      </section>
    );
  }

  return children;
}
