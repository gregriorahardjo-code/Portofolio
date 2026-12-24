export default function Recommendation({ data, tone }) {
  if (!data) return null;
  return (
    <figure className="rec" style={tone ? { background: tone } : undefined}>
      <blockquote>“{data.quote}”</blockquote>
      <figcaption>
        <b>{data.name}</b>
        <span>{data.role}</span>
        <span>{data.context}</span>
      </figcaption>
    </figure>
  );
}
