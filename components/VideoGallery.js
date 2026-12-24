export default function VideoGallery({ slug, videos }) {
  if (!videos || videos.length === 0) return null;
  return (
    <div className="gallery-grid even videos">
      {videos.map((v) => (
        <figure key={v.src}>
          <video controls preload="none" playsInline poster={`/projects/${slug}/${v.src.replace(/\.mp4$/, ".poster.jpg")}`}>
            <source src={`/projects/${slug}/${v.src}`} type="video/mp4" />
          </video>
          <figcaption>{v.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
