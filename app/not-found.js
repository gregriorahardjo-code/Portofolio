import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="detail" style={{ minHeight: "80vh", display: "grid", placeItems: "center", textAlign: "center" }}>
      <div className="wrap">
        <p className="eyebrow" style={{ justifyContent: "center" }}>Error 404</p>
        <h1 className="section-title">
          This part <span className="grad">isn&apos;t in the assembly.</span>
        </h1>
        <p className="lead" style={{ maxWidth: 520, margin: "1rem auto 2rem" }}>
          The page you were looking for doesn&apos;t exist, or it moved.
        </p>
        <Link href="/" className="btn primary">Back to the portfolio →</Link>
      </div>
    </section>
  );
}
