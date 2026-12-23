export default function Marquee({ items }) {
  const row = items.map((t) => <span key={t}>{t}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row}
        {items.map((t) => (
          <span key={`b-${t}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}
