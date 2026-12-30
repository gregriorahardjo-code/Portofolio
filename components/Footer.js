import Link from "next/link";

const index = [
  ["01", "About", "/#about"],
  ["02", "Experience", "/#experience"],
  ["03", "Projects", "/#projects"],
  ["04", "Skills", "/#skills"],
  ["05", "Contact", "/#contact"],
];

export default function Footer() {
  return (
    <footer className="foot meta">
      <span>© {new Date().getFullYear()} Gregorio Rahardjo</span>
      <nav aria-label="Footer">
        {index.map(([n, label, href]) => (
          <Link key={n} href={href}>
            <i>{n}</i> {label}
          </Link>
        ))}
      </nav>
      <Link href="/#top">Back to top</Link>
    </footer>
  );
}
