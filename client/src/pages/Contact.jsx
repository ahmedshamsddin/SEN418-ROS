export default function Contact() {
  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Contact / About</span>
        <h1 className="display-6 fw-bold">Visit Flame & Fork</h1>
      </div>
      <div className="row g-4">
        <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
          <h2 className="h4">About the restaurant</h2>
          <p>
            Flame & Fork is a modern casual restaurant focused on fast ordering, reliable service,
            and fresh comfort food for students, families, and staff.
          </p>
          <p>The prototype supports customer ordering and staff menu/order management.</p>
          </div>
        </div>
        </div>
        <div className="col-lg-6">
        <div className="card shadow-sm h-100">
          <div className="card-body">
          <h2 className="h4">Information</h2>
          <ul className="list-group list-group-flush">
            <li className="list-group-item px-0"><strong>Opening hours:</strong> Mon-Sun, 10:00 - 22:00</li>
            <li className="list-group-item px-0"><strong>Phone:</strong> +90 555 018 2026</li>
            <li className="list-group-item px-0"><strong>Address:</strong> 45 Bistro Avenue, Istanbul</li>
            <li className="list-group-item px-0"><strong>Social:</strong> Instagram, Facebook, X</li>
          </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
