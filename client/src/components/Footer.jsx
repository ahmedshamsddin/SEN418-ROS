export default function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <strong>Flame & Fork</strong>
            <p className="text-white-50 mb-0">
              Fresh meals, simple ordering, and quick service for dine-in, pickup, and delivery.
            </p>
          </div>
          <div className="col-md-3">
            <strong>Hours</strong>
            <p className="text-white-50 mb-0">Mon-Sun: 10:00 - 22:00</p>
          </div>
          <div className="col-md-3">
            <strong>Contact</strong>
            <p className="text-white-50 mb-0">+90 555 018 2026<br />Besyol Kucukcekmece, Istanbul</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
