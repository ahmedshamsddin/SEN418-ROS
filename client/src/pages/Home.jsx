import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import { fallbackMenu } from "../data/fallbackData";
import { useCart } from "../context/CartContext";

export default function Home() {
  const { addToCart } = useCart();
  const featured = fallbackMenu.slice(0, 3);

  return (
    <>
      <section className="hero d-flex align-items-center text-white">
        <div className="container py-5">
          <div>
            <span className="text-uppercase fw-bold text-warning small">Restaurant Ordering System</span>
            <h1 className="display-1 fw-bold">Flame & Fork</h1>
            <p className="lead col-lg-7">Fresh burgers, oven-fired pizza, handcrafted drinks, and desserts ordered in a few simple steps.</p>
            <div className="d-flex gap-2 flex-wrap">
              <Link className="btn btn-primary" to="/menu">Order Now</Link>
              <Link className="btn btn-light" to="/contact">Visit Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="mb-4">
          <span className="text-uppercase fw-bold text-primary small">Featured meals</span>
          <h2 className="display-6 fw-bold">Popular picks today</h2>
        </div>
        <div className="row g-4">
          {featured.map((item) => (
            <div className="col-md-4" key={item.item_id}>
              <MenuCard item={item} onAdd={addToCart} />
            </div>
          ))}
        </div>
      </section>

      <section className="py-5 bg-warning-subtle">
        <div className="container">
          <div className="mb-4">
            <span className="text-uppercase fw-bold text-primary small">Categories</span>
            <h2 className="display-6 fw-bold">Browse by craving</h2>
          </div>
          <div className="row g-3">
            {["burgers", "pizza", "drinks", "desserts"].map((category) => (
              <div className="col-sm-6 col-lg-3" key={category}>
                <Link to={`/menu?category=${category}`} className="card category-card text-decoration-none h-100">
                  <div className="card-body">
                    <span className="h4 text-capitalize d-block">{category}</span>
                    <small>View items</small>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
