// Keeps hyphenated words such as "X-rays" and "I-Beam" on one line.
export default function Title({ children }) {
  return String(children)
    .split(" ")
    .flatMap((w, i) => [
      i ? " " : "",
      w.includes("-") ? (
        <span key={i} style={{ whiteSpace: "nowrap" }}>
          {w}
        </span>
      ) : (
        w
      ),
    ]);
}
