const orderStatuses = ["pending", "preparing", "ready", "completed", "cancelled"];

export default function OrderTable({ orders, onStatusChange }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Order No.</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.order_id}>
              <td>#{order.order_id}</td>
              <td>{order.customer_name}</td>
              <td>{order.order_date}</td>
              <td>${Number(order.total_amount).toFixed(2)}</td>
              <td>
                {onStatusChange ? (
                  <select
                    className="form-select form-select-sm status-select"
                    value={order.order_status}
                    onChange={(event) => onStatusChange(order.order_id, event.target.value)}
                    aria-label={`Update order ${order.order_id} status`}
                  >
                    {orderStatuses.map((status) => (
                      <option value={status} key={status}>{status}</option>
                    ))}
                  </select>
                ) : (
                  <span className={`badge text-capitalize ${order.order_status === "completed" ? "text-bg-success" : "text-bg-warning"}`}>
                    {order.order_status}
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
