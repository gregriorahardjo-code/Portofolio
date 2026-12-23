export default function VideoGallery({ slug, videos }) {
  if (!videos || videos.length === 0) return null;
  return (
    <div className="gallery-grid">
      {videos.map((v) => (
        <figure key={v.src}>
          <video controls preload="metadata" playsInline>
            <source src={`/projects/${slug}/${v.src}`} type="video/mp4" />
          </video>
          <figcaption>{v.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
