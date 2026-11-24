import { Children, isValidElement, useEffect, useRef } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  FileText,
  ShieldCheck,
  Sparkles,
  UserX,
} from "lucide-react";
import "../App.css";
import { SiteFooter, SiteNav } from "../components/SiteChrome.jsx";
import {
  SUPPORT_EMAIL,
  useReveal,
  useStoredTheme,
} from "../components/site.js";

const HOME_LINKS = [
  ["/#why", "Why Cruise"],
  ["/#features", "What you can do"],
  ["/#onboarding-title", "Getting started"],
  ["/#stories", "For your team"],
];

const PAGES = [
  { href: "/terms", label: "Terms", icon: FileText },
  { href: "/privacy", label: "Privacy", icon: ShieldCheck },
  { href: "/delete-account", label: "Delete account", icon: UserX },
];

const slug = (text) =>
  String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/* Split flat <h2>/<p> content into numbered sections; anything before the first h2 is the intro. */
function splitSections(children) {
  const intro = [];
  const sections = [];
  Children.toArray(children).forEach((child) => {
    if (isValidElement(child) && child.type === "h2") {
      const title = child.props.children;
      sections.push({ id: slug(title), title, body: [] });
    } else if (sections.length) {
      sections[sections.length - 1].body.push(child);
    } else {
      intro.push(child);
    }
  });
  return { intro, sections };
}

export default function LegalLayout({
  eyebrow = "LEGAL",
  title,
  accent,
  updated = "November 16, 2026",
  children,
}) {
  const [dark, toggleTheme] = useStoredTheme();
  const bar = useRef(null);
  const path = window.location.pathname.replace(/\/+$/, "");
  const { intro, sections } = splitSections(children);
  useReveal();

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
    <main className={dark ? "site dark legal-site" : "site legal-site"}>
      <div className="read-progress" aria-hidden="true">
        <span ref={bar} />
      </div>
      <SiteNav links={HOME_LINKS} dark={dark} onToggleTheme={toggleTheme} />

      <header className="legal-hero wrap" id="top">
        <div className="legal-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="sun-shape" />
        </div>
        <div className="legal-hero-copy">
          <div className="eyebrow">
            <i /> CRUISE CHAT / {eyebrow}
          </div>
          <h1>
            {title} {accent && <em>{accent}</em>}
          </h1>
          {sections.length > 0 && intro}
          <div className="legal-meta">
            <span className="legal-date">Last updated · {updated}</span>
            <nav className="legal-tabs" aria-label="Legal pages">
              {PAGES.map(({ href, label, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                >
                  <Icon size={14} /> {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {sections.length > 0 ? (
        <section className="legal-body wrap">
          <aside className="legal-toc reveal">
            <div className="section-label">ON THIS PAGE</div>
            <ol>
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>
          <div className="legal-sections">
            {sections.map((s, i) => (
              <article className="legal-card reveal" id={s.id} key={s.id}>
                <span className="legal-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{s.title}</h2>
                  {s.body}
                </div>
              </article>
            ))}
            <a className="text-link legal-top" href="#top">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </section>
      ) : (
        <section className="legal-body single wrap">{children}</section>
      )}

      <section className="legal-closing wrap reveal">
        <div>
          <div className="closing-tag">STILL HAVE A QUESTION?</div>
          <h2>
            We’re happy to <em>help.</em>
          </h2>
        </div>
        <a className="button" href={`mailto:${SUPPORT_EMAIL}`}>
          Talk to our team <ArrowUpRight size={16} />
        </a>
        <span className="closing-spark">
          <Sparkles size={72} strokeWidth={1} />
        </span>
      </section>

      <SiteFooter />
    </main>
  );
}
