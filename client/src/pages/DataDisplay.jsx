import { useEffect, useState } from "react";
import { api } from "../services/api";

const tabs = ["orders", "menu", "categories", "customers", "payments"];

export default function DataDisplay() {
  const [active, setActive] = useState("orders");
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const loaders = {
      orders: api.getOrders,
      menu: api.getMenu,
      categories: api.getCategories,
      customers: api.getCustomers,
      payments: api.getPayments
    };
    loaders[active]().then(setRows).catch(() => setRows([]));
  }, [active]);

  const columns = rows[0] ? Object.keys(rows[0]).filter((key) => key !== "password") : [];

  return (
    <section className="container py-5">
      <div className="mb-4">
        <span className="text-uppercase fw-bold text-primary small">Data display</span>
        <h1 className="display-6 fw-bold">Prototype records</h1>
      </div>
      <div className="d-flex flex-wrap gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={active === tab ? "btn btn-primary text-capitalize" : "btn btn-outline-dark text-capitalize"}
            type="button"
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="card shadow-sm">
        <div className="card-body">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="table-light">
              <tr>
                {columns.map((column) => <th key={column}>{column.replaceAll("_", " ")}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={row.id || row.order_id || row.item_id || row.customer_id || row.payment_id || index}>
                  {columns.map((column) => (
                    <td key={column}>
                      {typeof row[column] === "boolean" ? (row[column] ? "Yes" : "No") : String(row[column])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>
      </div>
    </section>
  );
}
