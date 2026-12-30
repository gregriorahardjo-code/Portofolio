import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="slide ed lost">
      <div className="wrap ed-page">
        <h1>This page isn&apos;t here.</h1>
        <div>
          <p>The link may be old, or the page may have moved.</p>
          <Link href="/" className="btn primary">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  );
}
