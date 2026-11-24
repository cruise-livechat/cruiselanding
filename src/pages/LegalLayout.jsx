import { useEffect, useRef } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const LEGAL_LINKS = [
  ["/terms", "Terms"],
  ["/privacy", "Privacy"],
  ["/delete-account", "Delete account"],
];

export default function LegalLayout({ eyebrow = "LEGAL", title, children }) {
  const bar = useRef(null);
  const path = window.location.pathname.replace(/\/+$/, "");

  // thin bar at the top that fills as you read
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const done = max > 0 ? Math.min(1, window.scrollY / max) : 1;
      if (bar.current) bar.current.style.transform = `scaleX(${done})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <main className="site dark info-site">
      <div className="read-progress" aria-hidden="true">
        <span ref={bar} />
      </div>
      <nav className="nav wrap">
        <a className="brand" href="/" aria-label="Cruise Chat home">
          <span className="brand-mark">
            <MessageCircle size={18} strokeWidth={2.5} />
          </span>
          <span>
            cruise<span className="brand-light">chat</span>
          </span>
        </a>
        <a className="button button-small" href="/">
          Back to home <ArrowUpRight size={15} />
        </a>
      </nav>
      <article className="info-content wrap">
        <div className="section-label">CRUISE CHAT / {eyebrow}</div>
        <h1>{title}</h1>
        {children}
        <p className="legal-updated">Last updated: November 16, 2026</p>
      </article>
      <footer className="footer wrap">
        <a className="brand" href="/" aria-label="Cruise Chat home">
          <span className="brand-mark">
            <MessageCircle size={18} strokeWidth={2.5} />
          </span>
          <span>
            cruise<span className="brand-light">chat</span>
          </span>
        </a>
        <div className="footer-legal">
          {LEGAL_LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>
        </div>
      </footer>
    </main>
  );
}
