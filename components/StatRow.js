import Reveal from "./Reveal";

export default function StatRow({ stats }) {
  if (!stats || stats.length === 0) return null;
  return (
    <Reveal as="div" stagger className="stat-row" style={{ "--stat-count": stats.length }}>
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            border: "1px solid var(--line)",
            borderRadius: "var(--radius)",
            background: "var(--surface)",
            padding: "1.25rem",
          }}
        >
          <p
            className="mono"
            style={{ color: "var(--brass)", fontSize: "1.6rem", fontWeight: 500, margin: "0 0 0.4rem" }}
          >
            {s.value}
          </p>
          <p style={{ margin: "0 0 0.35rem", fontSize: "0.9rem" }}>{s.label}</p>
          {s.note && (
            <p className="muted" style={{ margin: 0, fontSize: "0.8rem", lineHeight: 1.5 }}>
              {s.note}
            </p>
          )}
        </div>
      ))}
    </Reveal>
  );
}
