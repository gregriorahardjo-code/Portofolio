import Reveal from "./Reveal";
import Gallery from "./Gallery";
import VideoGallery from "./VideoGallery";

export default function CaseSections({ slug, sections }) {
  return (
    <>
      {sections.map((s, i) => (
        <Reveal as="div" key={s.heading} className="case-section">
          <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
          <h2>{s.heading}</h2>
          {s.tip && <p className="tip">{s.tip}</p>}
          {s.text && s.text.map((t, k) => <p key={k} className="case-text">{t}</p>)}
          {s.bullets && (
            <ul className="case-list">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.table && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    {s.table.head.map((h, k) => (
                      <th key={k}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, k) => (
                    <tr key={k}>
                      {r.map((c, j) => (
                        <td key={j}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.images && <Gallery slug={slug} images={s.images} />}
          {s.videos && <VideoGallery slug={slug} videos={s.videos} />}
        </Reveal>
      ))}
    </>
  );
}
