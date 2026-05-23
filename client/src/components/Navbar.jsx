import { NavLink, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import logo from "../assets/images/flame-fork-logo.svg";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totals } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["Menu", "/menu"],
    ["Cart/Order", "/cart"],
    ["Dashboard", "/dashboard"],
    ["Manage Menu", "/manage-menu"],
    ["Data Display", "/data"],
    ["Contact", "/contact"]
  ];

  return (
    <header className="sticky-top border-bottom bg-light">
      <nav className="navbar navbar-expand-lg container py-3">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/" onClick={() => setIsOpen(false)}>
          <img className="brand-mark" src={logo} alt="Flame & Fork logo" />
          <span>Flame & Fork</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
            {links.map(([label, path]) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) => `nav-link px-lg-2 ${isActive ? "active fw-bold text-primary" : ""}`}
                onClick={() => setIsOpen(false)}
              >
                {label}
                {path === "/cart" && totals.count > 0 ? <span className="badge text-bg-danger ms-1">{totals.count}</span> : null}
              </NavLink>
            ))}
          </div>
          <div className="d-flex align-items-center gap-2 ms-lg-3 mt-3 mt-lg-0">
            {user ? (
              <>
                <span className="badge text-bg-secondary text-capitalize">{user.role}</span>
                <button
                  className="btn btn-outline-dark"
                  type="button"
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink className="btn btn-outline-dark" to="/login" onClick={() => setIsOpen(false)}>Login</NavLink>
                <NavLink className="btn btn-primary" to="/register" onClick={() => setIsOpen(false)}>Register</NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
