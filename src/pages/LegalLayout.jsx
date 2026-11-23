import { useCallback, useState } from "react";
import { ArrowLeft, ArrowUp, FileText, ShieldCheck, UserX } from "lucide-react";
import "../landing/landing.css";
import "./legal.css";
import { useTheme } from "../landing/site.js";
import { Logo, SiteFooter, ThemeToggle } from "../landing/SiteChrome.jsx";

const PAGES = [
  { href: "/terms", label: "Terms", icon: FileText },
  { href: "/privacy", label: "Privacy", icon: ShieldCheck },
  { href: "/delete-account", label: "Delete account", icon: UserX },
];

const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function TocList({ sections }) {
  return (
    <ol>
      {sections.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{s.text}</a>
        </li>
      ))}
    </ol>
  );
}

export default function LegalLayout({
  eyebrow = "Legal",
  title,
  intro,
  updated = "November 16, 2026",
  toc = true,
  children,
}) {
  const [theme, toggleTheme] = useTheme();
  const [sections, setSections] = useState([]);
  const path = window.location.pathname.replace(/\/+$/, "");

  // Give each section heading an id and list them in "On this page".
  const articleRef = useCallback((node) => {
    if (!node) return;
    const found = [...node.querySelectorAll("h2")].map((h) => {
      if (!h.id) h.id = slug(h.textContent);
      return { id: h.id, text: h.textContent };
    });
    setSections(found);
  }, []);

  const showToc = toc && sections.length > 0;

  return (
    <div className={theme === "dark" ? "lp legal dark" : "lp legal"}>
      <header className="legal-hero" id="top">
        <div className="aurora" aria-hidden="true">
          <i className="sw1" />
          <i className="sw2" />
          <i className="sw4" />
          <span className="stars" />
          <span className="grain" />
        </div>
        <div className="in">
          <nav className="nav" aria-label="Main">
            <a href="/" aria-label="Cruise Chat home">
              <Logo />
            </a>
            <div className="nav-right">
              <ThemeToggle onToggle={toggleTheme} />
              <a className="btn btn-accent btn-sm back" href="/">
                <ArrowLeft /> <span>Back to home</span>
              </a>
            </div>
          </nav>

          <div className="legal-head">
            <span className="eyebrow">Cruise Chat · {eyebrow}</span>
            <h1>{title}</h1>
            {intro && <p className="legal-intro">{intro}</p>}
            <div className="legal-meta">
              <span className="updated">Last updated {updated}</span>
            </div>
            <nav className="legal-tabs" aria-label="Legal pages">
              {PAGES.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                >
                  <Icon /> {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className={showToc ? "in legal-body has-toc" : "in legal-body"}>
        {showToc && (
          <aside className="toc">
            <nav className="toc-wide" aria-label="On this page">
              <span className="toc-title">On this page</span>
              <TocList sections={sections} />
            </nav>
            <details className="toc-narrow">
              <summary>On this page</summary>
              <TocList sections={sections} />
            </details>
          </aside>
        )}
        <article className="legal-card" ref={articleRef}>
          {children}
          {showToc && (
            <a className="to-top" href="#top">
              <ArrowUp /> Back to top
            </a>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
