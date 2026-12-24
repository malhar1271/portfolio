import type { Metadata } from "next";
import { SitePage } from "../components/site-page";

export const metadata: Metadata = {
  title: "Contact | Malhar Shirur",
  description: "Get in touch with Malhar Shirur about a project or collaboration.",
};

export default function ContactPage() {
  return (
    <SitePage className="site-page-contact">
      <section className="page-intro contact-intro">
        <h1>Have a project<br />in mind?</h1>
        <p className="intro-copy">I’d love to hear about it. Send a brief and I’ll reply within two working days.</p>
      </section>
      <section className="contact-card">
        <div>
          <span className="eyebrow">Email</span>
          <a className="contact-email" href="mailto:shirurmalhar@gmail.com">
            shirurmalhar@gmail.com
            <svg className="contact-link-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
          </a>
        </div>
        <div className="contact-secondary">
          <div>
            <span className="eyebrow">Elsewhere</span>
            <a href="https://www.linkedin.com/in/malhar-shirur-b53707285" target="_blank" rel="noreferrer">
              LinkedIn <svg className="contact-link-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" /></svg>
            </a>
          </div>
          <div><span className="eyebrow">Based in</span><p>Helsinki, Finland</p></div>
        </div>
      </section>
    </SitePage>
  );
}
