import { ArrowUpRight, MessageCircle } from "lucide-react";

export default function LegalLayout({ eyebrow = "LEGAL", title, children }) {
  return (
    <main className="site dark info-site">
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
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/delete-account">Delete account</a>
          <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>
        </div>
      </footer>
    </main>
  );
}
