import CopyEmail from "./CopyEmail";
import { links } from "../lib/site";

// Used on the home page and on /contact.
export default function Contact({ as: H = "h2", page }) {
  return (
    <section className={`slide ed contact${page ? " page" : ""}`} id="contact">
      <div className="wrap ed-page">
        <H>I&apos;m looking for internships and research work. Email is the fastest way to reach me.</H>

        <div className="mail">
          <a href={`mailto:${links.email}`}>
            rahardjo_1207
            <wbr />
            @tamu.edu
          </a>
          <CopyEmail email={links.email} />
        </div>

        <ul className="ways">
          <li>
            <a href={links.linkedin} target="_blank" rel="noreferrer">
              <span>LinkedIn</span>
              <span className="meta">in/gregorio-rahardjo</span>
            </a>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <span className="meta">gregriorahardjo-code</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}?subject=${encodeURIComponent("Resume request")}`}>
              <span>Resume</span>
              <span className="meta">Ask by email</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
