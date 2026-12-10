import { useEffect, useMemo, useState } from "react";
import KpiCard from "./components/KpiCard";
import PerformanceChart from "./components/PerformanceChart";
import { INITIAL_ACTIVITY, INITIAL_METRICS_BY_RANGE } from "./data/dashboardData";

const RANGE_LABELS = {
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  "90d": "Last 90 Days",
};

export default function App() {
  const [range, setRange] = useState(() => localStorage.getItem("dashboard_range") || "7d");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [entryCategory, setEntryCategory] = useState("Orders");
  const [entryAmount, setEntryAmount] = useState("");

  const [activity, setActivity] = useState(() => {
    try {
      const saved = localStorage.getItem("dashboard_activity");
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITY;
    } catch {
      return INITIAL_ACTIVITY;
    }
  });

  useEffect(() => {
    localStorage.setItem("dashboard_range", range);
  }, [range]);

  useEffect(() => {
    localStorage.setItem("dashboard_activity", JSON.stringify(activity));
  }, [activity]);

  const metrics = INITIAL_METRICS_BY_RANGE[range] || INITIAL_METRICS_BY_RANGE["7d"];

  const addedRevenue = useMemo(
    () => activity.reduce((sum, row) => sum + (Number(row.amount) || 0), 0) -
      INITIAL_ACTIVITY.reduce((sum, row) => sum + (Number(row.amount) || 0), 0),
    [activity]
  );

  const filteredActivity = useMemo(() => {
    return activity.filter((row) => {
      const matchesCat = category === "All" || row.category === category;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        row.customer.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activity, category, search]);

  const handleAddRecord = (e) => {
    e.preventDefault();
    const cleanName = customerName.trim();
    const numericAmount = Number(entryAmount);
    if (!cleanName || !numericAmount || numericAmount <= 0) return;

    const newRow = {
      id: `TXN-${Math.floor(1050 + Math.random() * 8900)}`,
      customer: cleanName,
      category: entryCategory,
      amount: numericAmount,
      status: "Completed",
      date: "Just now",
    };

    setActivity((prev) => [newRow, ...prev]);
    setCustomerName("");
    setEntryAmount("");
  };

  const handleResetData = () => {
    setRange("7d");
    setCategory("All");
    setSearch("");
    setActivity(INITIAL_ACTIVITY);
    localStorage.removeItem("dashboard_activity");
    localStorage.removeItem("dashboard_range");
  };

  const totalRevenue = metrics.revenue + addedRevenue;

  return (
    <div className="page-wrap">
      <div
        className="glass-card"
        style={{ position: "relative", overflow: "hidden", padding: "1.75rem", marginBottom: "1.5rem" }}
      >
        <svg
          viewBox="0 0 400 200"
          style={{ position: "absolute", right: "-25px", top: "-20px", width: "260px", height: "150px", opacity: 0.24, pointerEvents: "none" }}
        >
          <circle cx="295" cy="70" r="70" fill="#6366f1" />
          <circle cx="225" cy="115" r="50" fill="#ec4899" />
          <rect x="265" y="25" width="80" height="80" rx="20" fill="#38bdf8" />
        </svg>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <span className="badge">Analytics & Operations</span>
            <h1 style={{ margin: "0.4rem 0 0.25rem", fontSize: "2rem" }}>React Dashboard</h1>
            <p style={{ margin: 0, color: "#cbd5e1" }}>
              Track key metrics, compare performance targets, and log live activity records.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.55rem", alignItems: "center", flexWrap: "wrap" }}>
            {Object.keys(RANGE_LABELS).map((key) => (
              <button
                key={key}
                type="button"
                className={range === key ? "" : "secondary"}
                onClick={() => setRange(key)}
              >
                {RANGE_LABELS[key]}
              </button>
            ))}
            <button type="button" className="secondary" onClick={handleResetData}>
              Reset
            </button>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.1rem",
          marginBottom: "1.5rem",
        }}
      >
        <KpiCard
          title="Total Revenue"
          value={`$${totalRevenue.toLocaleString()}`}
          delta={metrics.revenueDelta}
          subtitle={RANGE_LABELS[range]}
        />
        <KpiCard
          title="Completed Orders"
          value={metrics.orders.toLocaleString()}
          delta={metrics.ordersDelta}
          subtitle="Across all channels"
        />
        <KpiCard
          title="Active Visitors"
          value={metrics.visitors.toLocaleString()}
          delta={metrics.visitorsDelta}
          subtitle="Unique sessions"
        />
        <KpiCard
          title="Conversion Rate"
          value={metrics.conversion}
          delta={metrics.conversionDelta}
          subtitle="Visitor to order rate"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "1.25rem",
          marginBottom: "1.5rem",
        }}
      >
        <PerformanceChart series={metrics.series} rangeLabel={RANGE_LABELS[range]} />

        <div className="glass-card" style={{ padding: "1.35rem" }}>
          <h2 style={{ margin: "0 0 0.25rem", fontSize: "1.15rem" }}>Log New Record</h2>
          <p style={{ margin: "0 0 1rem", color: "#94a3b8", fontSize: "0.86rem" }}>
            Saved automatically to browser storage.
          </p>

          <form onSubmit={handleAddRecord} style={{ display: "grid", gap: "0.8rem" }}>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer or item name"
            />
            <select value={entryCategory} onChange={(e) => setEntryCategory(e.target.value)}>
              <option value="Orders">Orders</option>
              <option value="Subscriptions">Subscriptions</option>
              <option value="Support">Support</option>
            </select>
            <input
              type="number"
              min="1"
              step="any"
              value={entryAmount}
              onChange={(e) => setEntryAmount(e.target.value)}
              placeholder="Amount ($)"
            />
            <button type="submit">Add Record</button>
          </form>
        </div>
      </div>

      <div className="glass-card" style={{ padding: "1.35rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "0.85rem",
            flexWrap: "wrap",
            marginBottom: "1rem",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Recent Activity</h2>

          <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ID or customer..."
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Orders">Orders</option>
              <option value="Subscriptions">Subscriptions</option>
              <option value="Support">Support</option>
            </select>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
                <th>When</th>
              </tr>
            </thead>
            <tbody>
              {filteredActivity.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ color: "#94a3b8" }}>
                    No matching activity records.
                  </td>
                </tr>
              ) : (
                filteredActivity.map((row) => (
                  <tr key={row.id}>
                    <td><strong>{row.id}</strong></td>
                    <td>{row.customer}</td>
                    <td><span className="badge">{row.category}</span></td>
                    <td>${Number(row.amount).toLocaleString()}</td>
                    <td>
                      <span className={`badge ${row.status === "Completed" ? "positive" : "warning"}`}>
                        {row.status}
                      </span>
                    </td>
                    <td style={{ color: "#94a3b8" }}>{row.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
