export default function KpiCard({ title, value, delta, positive = true, subtitle }) {
  return (
    <div className="glass-card" style={{ padding: "1.25rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ color: "#94a3b8", fontSize: "0.88rem", fontWeight: 600 }}>{title}</span>
        <span className={`badge ${positive ? "positive" : "warning"}`}>{delta}</span>
      </div>
      <div style={{ fontSize: "1.75rem", fontWeight: 800, margin: "0.45rem 0 0.2rem" }}>{value}</div>
      {subtitle && <div style={{ color: "#94a3b8", fontSize: "0.82rem" }}>{subtitle}</div>}
    </div>
  );
}
