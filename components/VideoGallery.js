import Reveal from "./Reveal";

export default function VideoGallery({ slug, videos }) {
  if (!videos || videos.length === 0) return null;
  return (
    <Reveal as="div" stagger className="gallery-grid">
      {videos.map((v) => (
        <figure key={v.src}>
          <video controls preload="metadata">
            <source src={`/projects/${slug}/${v.src}`} type="video/mp4" />
          </video>
          <figcaption>{v.caption}</figcaption>
        </figure>
      ))}
    </Reveal>
  );
}
