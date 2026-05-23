import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import { useCart } from "../context/CartContext";
import { categories, fallbackMenu } from "../data/fallbackData";
import { api } from "../services/api";

export default function Menu() {
  const location = useLocation();
  const initialCategory = new URLSearchParams(location.search).get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(fallbackMenu);
  const [message, setMessage] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    api.getMenu({ category: activeCategory, search })
      .then(setItems)
      .catch(() => setItems(fallbackMenu));
  }, [activeCategory, search]);

  const visibleItems = useMemo(() => {
    const term = search.toLowerCase();
    return items.filter((item) => !term || item.item_name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term));
  }, [items, search]);

  function handleAdd(item) {
    addToCart(item);
    setMessage(`${item.item_name} added to cart.`);
    window.setTimeout(() => setMessage(""), 1800);
  }

  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Menu</span>
        <h1 className="display-6 fw-bold">Choose your meal</h1>
      </div>
      <div className="d-flex flex-column flex-lg-row justify-content-between gap-3 mb-4">
        <div className="btn-group flex-wrap" role="group" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              className={activeCategory === category.id ? "btn btn-dark" : "btn btn-outline-dark"}
              type="button"
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <input className="form-control menu-search" placeholder="Search menu..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      {message ? <p className="alert alert-success">{message}</p> : null}
      <div className="row g-4">
        {visibleItems.map((item) => (
          <div className="col-sm-6 col-xl-3" key={item.item_id}>
            <MenuCard item={item} onAdd={handleAdd} />
          </div>
        ))}
      </div>
    </section>
  );
}
