import Link from "next/link";
import { ansysTypes, clubs, labFab, software, skillProof } from "../lib/site";

function Rows({ title, items }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((s) => (
          <li key={s}>
            <span>{s}</span>
            <span className="proof">
              {(skillProof[s] || []).map(([label, href]) => (
                <Link key={href} href={`/projects/${href}`} aria-label={`${s}: see the ${label} project`}>
                  {label}
                </Link>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Each skill links to the projects where it was used.
export default function SkillMap() {
  return (
    <>
      <div className="skillmap">
        <Rows title="Software" items={software} />
        <Rows title="Lab and fabrication" items={labFab} />
      </div>
      <dl className="skill-extra">
        <div>
          <dt>ANSYS analyses</dt>
          <dd>{ansysTypes.join(", ")}</dd>
        </div>
        <div>
          <dt>Clubs</dt>
          <dd>{clubs.join(", ")}</dd>
        </div>
      </dl>
    </>
  );
}
