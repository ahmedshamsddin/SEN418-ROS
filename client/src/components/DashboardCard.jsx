export default function DashboardCard({ label, value, tone = "orange" }) {
  return (
    <div className={`card h-100 shadow-sm stat-card border-${tone}`}>
      <div className="card-body">
        <span className="text-secondary fw-semibold">{label}</span>
        <strong className="d-block fs-2 mt-2">{value}</strong>
      </div>
    </div>
  );
}
