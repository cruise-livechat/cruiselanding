import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { APP_URL, SUPPORT_EMAIL } from "./site.js";

export function Brand({ href = "/" }) {
  return (
    <a className="brand" href={href} aria-label="Cruise Chat home">
      <span className="brand-mark">
        <img src="/icon.svg" alt="" />
      </span>
      <span>
        cruise<span className="brand-light">chat</span>
      </span>
    </a>
  );
}

/* Top bar shared by every page. links: [href, label, id] */
export function SiteNav({ links, active, dark, onToggleTheme, brandHref }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className={scrolled ? "nav wrap scrolled" : "nav wrap"}>
      <Brand href={brandHref} />
      <button
        className="menu-button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([href, label, id]) => (
          <a
            key={href}
            href={href}
            className={active && active === id ? "active" : undefined}
            aria-current={active && active === id ? "true" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <a
          href="/contact"
          aria-current={
            window.location.pathname.replace(/\/+$/, "") === "/contact"
              ? "page"
              : undefined
          }
          onClick={() => setMenuOpen(false)}
        >
          Contact
        </a>
      </div>
      <div className="nav-actions">
        <StoreBadges compact />
        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
        >
          <span className="spin-in" key={dark ? "sun" : "moon"}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </span>
        </button>
        <a className="sign-in" href={APP_URL}>
          Log in
        </a>
        <a className="button button-small" href={APP_URL}>
          Get started <ArrowUpRight size={15} />
        </a>
      </div>
    </nav>
  );
}

const LEGAL_LINKS = [
  ["/contact", "Contact"],
  ["/terms", "Terms"],
  ["/privacy", "Privacy"],
  ["/delete-account", "Delete account"],
];

export function SiteFooter({ brandHref = "/" }) {
  const path = window.location.pathname.replace(/\/+$/, "");
  return (
    <footer className="footer wrap">
      <div className="footer-brand">
        <Brand href={brandHref} />
        <StoreBadges compact />
      </div>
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
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </div>
      <span>Good chats start here. © 2026 Cruise Chat</span>
    </footer>
  );
}

export function StoreBadges({ compact = false }) {
  return (
    <div className={compact ? "store-badges compact" : "store-badges"}>
      <a
        className="store-badge"
        href="https://apps.apple.com/search?term=Cruise%20Chat"
        target="_blank"
        rel="noreferrer"
        aria-label="Search Cruise Chat on the App Store"
      >
        <svg viewBox="0 0 20 22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M15.9 11.7c0-2.3 1.9-3.4 2-3.5a4.3 4.3 0 0 0-3.4-1.8c-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.9-3-.9a4.5 4.5 0 0 0-3.8 2.3c-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2-.1 1.6-.7 3-.7s1.8.7 3.1.7c1.3 0 2-1.2 2.8-2.4a10 10 0 0 0 1.3-2.7 4 4 0 0 1-2.6-3.5ZM13.6 4.9A4.2 4.2 0 0 0 14.5 2a4.3 4.3 0 0 0-2.7 1.4 4 4 0 0 0-1 2.8 3.6 3.6 0 0 0 2.8-1.3Z"
          />
        </svg>
        <span>
          <small>Download on the</small>
          <b>App Store</b>
        </span>
      </a>
      <a
        className="store-badge"
        href="https://play.google.com/store/apps/details?id=com.cruisethech.chat"
        target="_blank"
        rel="noreferrer"
        aria-label="Download Cruise Chat on Google Play"
      >
        <svg viewBox="0 0 22 24" aria-hidden="true">
          <path
            fill="#34a853"
            d="M2 1.5 13 12 2 22.5c-.5-.3-.8-.8-.8-1.5V3c0-.7.3-1.2.8-1.5Z"
          />
          <path fill="#4285f4" d="m14 13 3 3-12 7 9-10Z" />
          <path
            fill="#fbbc04"
            d="m14 11 3-3 4.2 2.5c1 .6 1 1.4 0 2L17 15l-3-4Z"
          />
          <path fill="#ea4335" d="m5 1 12 7-3 3L5 1Z" />
        </svg>
        <span>
          <small>GET IT ON</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}
