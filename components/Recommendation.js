export default function Recommendation({ data }) {
  if (!data) return null;
  return (
    <figure className="quote">
      <blockquote>“{data.quote}”</blockquote>
      <figcaption>
        <b>{data.name}</b>
        <span className="meta">
          {data.role}
          <br />
          {data.context}
        </span>
      </figcaption>
    </figure>
  );
}
