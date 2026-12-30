// One job or leadership role: date, role, what was done.
export default function TimelineItem({ role, org, location, date, bullets, href }) {
  return (
    <article className="job">
      <p className="meta">
        {date}
        <br />
        {location}
      </p>
      <div>
        <h3>{role}</h3>
        <p>{org}</p>
        {href && <a href={href}>See the project</a>}
      </div>
      <ul>
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </article>
  );
}
