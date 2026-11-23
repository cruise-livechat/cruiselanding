import { MessageCircle, Moon, Sun } from "lucide-react";
import { SUPPORT_EMAIL } from "./site.js";

export function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark">
        <MessageCircle size={18} strokeWidth={2.5} />
      </span>
      <span>
        cruise<span className="logo-light">chat</span>
      </span>
    </span>
  );
}

export function ThemeToggle({ onToggle }) {
  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onToggle}
      aria-label="Switch between light and dark mode"
      title="Light or dark"
    >
      <Moon className="moon" />
      <Sun className="sun" />
    </button>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="in row">
        <a href="/" aria-label="Cruise Chat home">
          <Logo />
        </a>
        <nav className="f-links" aria-label="Legal">
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/delete-account">Delete account</a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </nav>
        <span>© 2026 Cruise Chat. Good chats start here.</span>
      </div>
    </footer>
  );
}
