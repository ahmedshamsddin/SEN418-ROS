export default function MenuCard({ item, onAdd }) {
  return (
    <article className="card h-100 shadow-sm food-card">
      <img className="card-img-top food-card-img" src={item.image} alt={item.item_name} />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between gap-2 mb-2">
          <span className="badge text-bg-light text-capitalize">{item.category}</span>
          <span className={item.availability ? "badge text-bg-success" : "badge text-bg-danger"}>
            {item.availability ? "Available" : "Unavailable"}
          </span>
        </div>
        <h3 className="h5 card-title">{item.item_name}</h3>
        <p className="card-text text-secondary flex-grow-1">{item.description}</p>
        <div className="d-flex align-items-center justify-content-between gap-2 mt-2">
          <strong className="fs-5">${Number(item.price).toFixed(2)}</strong>
          <button className="btn btn-primary" disabled={!item.availability} type="button" onClick={() => onAdd(item)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
