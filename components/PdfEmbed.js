// Desktop: PDF shown in the page. Phones: tap the first-page preview to open it.
export default function PdfEmbed({ title, src, preview }) {
  return (
    <div className="pdf">
      <div className="pdf-head">
        <h3>{title}</h3>
        <a href={src} target="_blank" rel="noopener noreferrer">
          Open full screen ↗
        </a>
      </div>
      <iframe src={src} title={title || "PDF preview"} loading="lazy" />
      {preview && (
        <a className="pdf-preview" href={src} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt={`First page of ${title}`} loading="lazy" />
        </a>
      )}
    </div>
  );
}
