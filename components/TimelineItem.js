import Spot from "./Spot";

// One experience / leadership card.
export default function TimelineItem({ role, org, location, date, bullets, href }) {
  return (
    <Spot className="exp-card">
      <div className="card-body">
        <p className="date">
          {date} · {location}
        </p>
        <h3>{role}</h3>
        <p className="org">{org}</p>
        <ul>
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
        {href && (
          <a href={href} className="more">
            See the project →
          </a>
        )}
      </div>
    </Spot>
  );
}
