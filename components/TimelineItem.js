import Spot from "./Spot";
import Reveal from "./Reveal";

export default function TimelineItem({ role, org, location, date, bullets, href }) {
  const [start, ...rest] = date.split(" – ");
  return (
    <Reveal className="tl-item">
      <div className="tl-date">
        <b>{start}</b>
        {rest.length ? `→ ${rest.join(" – ")}` : ""}
        <br />
        {location}
      </div>
      <Spot className="card-body-wrap">
        <div className="card-body">
          <h3>{role}</h3>
          <p className="org">{org}</p>
          <ul>
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {href && (
            <a href={href} className="mono" style={{ display: "inline-block", marginTop: "1rem", fontSize: "12px", color: "var(--accent)" }}>
              VIEW PROJECT →
            </a>
          )}
        </div>
      </Spot>
    </Reveal>
  );
}
