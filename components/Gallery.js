export default function Gallery({ slug, images }) {
  if (!images || images.length === 0) return null;
  return (
    <div className="gallery-grid">
      {images.map((img) => (
        <figure key={img.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/projects/${slug}/${img.src}`} alt={img.caption} loading="lazy" />
          <figcaption>{img.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
