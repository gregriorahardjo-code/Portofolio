import Link from "next/link";

export default function BackLink() {
  return (
    <Link href="/projects" className="meta back">
      All projects
    </Link>
  );
}
