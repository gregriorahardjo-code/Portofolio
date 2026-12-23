export default function StatRow({ stats }) {
  if (!stats || stats.length === 0) return null;
  return (
    <div className="stat-row" style={{ "--stat-count": stats.length }}>
      {stats.map((s, i) => (
        <div key={i} className="stat-card">
          <p className="val grad">{s.value}</p>
          <p className="lab">{s.label}</p>
          {s.note && <p className="note">{s.note}</p>}
        </div>
      ))}
    </div>
  );
}
