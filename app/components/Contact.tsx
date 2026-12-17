import { Link } from "react-router";

export function Contact() {
  return (
    <section className="contact" aria-labelledby="contact-heading">
      <header className="section-heading">
        <h2 id="contact-heading">Get in touch</h2>
        <p>Open to full-time engineering and research.</p>
      </header>
      <a className="contact-email" href="mailto:hello@humza.io">hello@humza.io</a>
      <p className="contact-links">
        <a href="https://x.com/0xHumza" target="_blank" rel="noreferrer">x</a> ·{" "}
        <a href="https://github.com/humzakhan" target="_blank" rel="noreferrer">github</a> ·{" "}
        <a href="https://www.linkedin.com/in/humzakhaan/" target="_blank" rel="noreferrer">linkedin</a> ·{" "}
        <Link to="/resume">resume</Link>
      </p>
    </section>
  );
}
