import { Link, NavLink } from "react-router";
import { Clock } from "./Clock";

interface NavProps {
  /** Static (JS-free) pages: the blog is the current section, and a small script runs the clock. */
  staticPage?: boolean;
}

const STATIC_CLOCK = `(function(){var el=document.getElementById("clock");function tick(){el.textContent="MTL "+new Intl.DateTimeFormat("en-CA",{timeZone:"America/Montreal",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date())}tick();setInterval(tick,30000)})()`;

export function Nav({ staticPage = false }: NavProps) {
  return (
    <nav className="nav">
      <Link className="nav-name" to="/">humza k<span className="nav-dot">.</span></Link>
      <div className="nav-links">
        <NavLink to="/" end>home</NavLink>
        <NavLink to="/works">works</NavLink>
        <NavLink to="/resume">resume</NavLink>
        {/* Plain anchor: blog pages are static documents, so force a full page load. */}
        <a href="/blog/" className={staticPage ? "active" : undefined}>blog</a>
        <Clock />
        {staticPage && <script dangerouslySetInnerHTML={{ __html: STATIC_CLOCK }} />}
      </div>
    </nav>
  );
}
