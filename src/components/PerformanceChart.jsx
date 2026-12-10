export default function PerformanceChart({ series = [], rangeLabel = "Last 7 Days" }) {
  const maxVal = Math.max(
    1,
    ...series.flatMap((d) => [Number(d.value) || 0, Number(d.target) || 0])
  );

  return (
    <div className="glass-card" style={{ padding: "1.35rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.15rem" }}>Revenue vs. Target</h2>
          <p style={{ margin: "0.2rem 0 0", color: "#94a3b8", fontSize: "0.86rem" }}>
            Performance overview ({rangeLabel})
          </p>
        </div>
        <div style={{ display: "flex", gap: "1rem", fontSize: "0.82rem", color: "#cbd5e1" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#818cf8", display: "inline-block" }} />
            Actual
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
            <span style={{ width: 10, height: 10, borderRadius: 999, background: "#38bdf8", display: "inline-block" }} />
            Target
          </span>
        </div>
      </div>

      <svg viewBox="0 0 600 230" style={{ width: "100%", height: "auto", display: "block" }}>
        <line x1="40" y1="190" x2="580" y2="190" stroke="rgba(148,163,184,0.22)" strokeWidth="1.5" />
        <line x1="40" y1="115" x2="580" y2="115" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />
        <line x1="40" y1="40" x2="580" y2="40" stroke="rgba(148,163,184,0.12)" strokeDasharray="4 4" />

        {series.map((item, idx) => {
          const slotWidth = 520 / Math.max(1, series.length);
          const xCenter = 50 + idx * slotWidth + slotWidth / 2;
          const barWidth = Math.min(34, slotWidth * 0.36);

          const valHeight = ((Number(item.value) || 0) / maxVal) * 145;
          const targetHeight = ((Number(item.target) || 0) / maxVal) * 145;

          const valY = 190 - valHeight;
          const targetY = 190 - targetHeight;

          return (
            <g key={item.label}>
              <rect
                x={xCenter - barWidth - 2}
                y={targetY}
                width={barWidth}
                height={Math.max(2, targetHeight)}
                rx="6"
                fill="rgba(56, 189, 248, 0.32)"
                stroke="#38bdf8"
                strokeWidth="1"
              />
              <rect
                x={xCenter + 2}
                y={valY}
                width={barWidth}
                height={Math.max(2, valHeight)}
                rx="6"
                fill="#6366f1"
              />
              <text
                x={xCenter}
                y="212"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="12"
                fontWeight="600"
              >
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
