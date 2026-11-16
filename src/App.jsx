import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChartNoAxesColumn,
  Clock3,
  Ellipsis,
  Eye,
  HeartHandshake,
  Inbox,
  Menu,
  MessageCircle,
  Moon,
  Monitor,
  Settings,
  Sparkles,
  Sun,
  Users,
  X,
  Zap,
} from "lucide-react";
import "./App.css";
import TermsPage from "./pages/TermsPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import DeleteAccountPage from "./pages/DeleteAccountPage.jsx";
const features = [
  {
    icon: Eye,
    title: "See the whole story",
    text: "Know who’s on your site, what they’re looking at, and where they need a hand.",
  },
  {
    icon: Zap,
    title: "Jump in at the right moment",
    text: "Turn a curious visit into a real conversation with a little well-timed help.",
  },
  {
    icon: HeartHandshake,
    title: "Keep every reply human",
    text: "One tidy inbox for your team, with context that makes every answer feel personal.",
  },
];
function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const path = window.location.pathname;
  if (path === "/terms") return <TermsPage />;
  if (path === "/privacy") return <PrivacyPage />;
  if (path === "/delete-account") return <DeleteAccountPage />;
  return (
    <main className={dark ? "site dark" : "site"}>
      <nav className="nav wrap">
        <a className="brand" href="#top" aria-label="Cruise Chat home">
          <span className="brand-mark">
            <MessageCircle size={18} strokeWidth={2.5} />
          </span>
          <span>
            cruise<span className="brand-light">chat</span>
          </span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#why" onClick={() => setMenuOpen(false)}>
            Why Cruise
          </a>
          <a href="#features" onClick={() => setMenuOpen(false)}>
            What you can do
          </a>
          <a href="#onboarding-title" onClick={() => setMenuOpen(false)}>
            Getting started
          </a>
          <a href="#stories" onClick={() => setMenuOpen(false)}>
            For your team
          </a>
        </div>
        <div className="nav-actions">
          <StoreBadges compact />
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="sign-in" href="https://v2.cruisethech.chat/">
            Log in
          </a>
          <a
            className="button button-small"
            href="https://v2.cruisethech.chat/"
          >
            Get started <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> THE LIVE CHAT THAT GETS IT
          </div>
          <h1>
            Good chats.
            <br />
            Great <em>momentum.</em>
          </h1>
          <p className="hero-lede">
            Your visitors have questions. Your team has answers. Cruise brings
            them together, right when it matters.
          </p>
          <div className="hero-actions">
            <a className="button" href="https://v2.cruisethech.chat/">
              Start a conversation <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href="#why">
              Take a look around <ArrowDown size={14} />
            </a>
          </div>
          <StoreBadges />
          <div className="proof">
            <div className="avatar-stack">
              <b>J</b>
              <b>M</b>
              <b>A</b>
              <b>+</b>
            </div>
            <span>
              Small teams. Big <strong>“we’ve got you.”</strong>
            </span>
          </div>
        </div>
        <div className="hero-art" aria-label="Cruise Chat dashboard preview">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="sun-shape" />
          <div className="dashboard-window">
            <div className="dash-top">
              <div className="dash-brand">
                <span className="mini-mark">
                  <MessageCircle size={15} />
                </span>{" "}
                Cruisechat
              </div>
              <div className="dash-live">
                <i /> Monitoring <small>Updated just now</small>
              </div>
              <div className="dash-dots">
                <Ellipsis size={17} />
              </div>
            </div>
            <div className="dash-body">
              <aside className="dash-side">
                <div className="side-active">
                  <Monitor size={14} /> Monitoring
                </div>
                <div>
                  <Inbox size={14} /> Inbox
                </div>
                <div>
                  <Users size={14} /> Visitors
                </div>
                <div>
                  <ChartNoAxesColumn size={14} /> Reports
                </div>
                <div>
                  <Users size={14} /> Agents
                </div>
                <div>
                  <Settings size={14} /> Settings
                </div>
              </aside>
              <div className="dash-content">
                <div className="dash-greeting">
                  Good morning, Cruise <Sparkles size={14} />
                  <small>Here’s what’s happening across your workspace.</small>
                </div>
                <div className="dash-cards">
                  <div className="dash-card">
                    <div className="card-icon orange">
                      <MessageCircle size={16} />
                    </div>
                    <b>
                      Open conversations <strong>(2)</strong>
                    </b>
                    <small>Currently active conversations</small>
                    <span className="card-arrow">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                  <div className="dash-card">
                    <div className="card-icon blue">
                      <Users size={16} />
                    </div>
                    <b>Visitors online</b>
                    <small className="big-stat">08</small>
                    <small>Exploring your site right now</small>
                  </div>
                  <div className="dash-card">
                    <div className="card-icon green">
                      <MessageCircle size={16} />
                    </div>
                    <b>Active chats</b>
                    <small className="big-stat">02</small>
                    <small>0 awaiting a reply</small>
                  </div>
                  <div className="dash-card">
                    <div className="card-icon purple">
                      <Clock3 size={16} />
                    </div>
                    <b>First response</b>
                    <small className="big-stat">28s</small>
                    <small>That’s quick.</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="floating-chat">
            <div className="float-head">
              <span className="float-avatar">C</span>
              <div>
                <b>We’re here for you</b>
                <small>
                  <i /> Usually replies in minutes
                </small>
              </div>
              <span className="float-close">
                <Ellipsis size={15} />
              </span>
            </div>
            <div className="float-message">
              Hello there!
              <br />
              What can we help you with today?
            </div>
            <div className="float-reply">
              I have a quick question… <ArrowUp size={13} />
            </div>
          </div>
          <div className="note-pill">
            <Sparkles size={14} /> A little help goes a long way
          </div>
        </div>
        <div className="hero-bottom">
          <span>LESS WAITING, MORE “WOW”</span>
          <span>
            Scroll to meet your new favorite tool
            <ArrowDown size={12} />
          </span>
          <span>MADE FOR REAL PEOPLE</span>
        </div>
      </section>
      <section className="ticker">
        <div>
          GOOD CONVERSATIONS MOVE BUSINESS <Sparkles size={14} /> GOOD
          CONVERSATIONS MOVE BUSINESS <Sparkles size={14} /> GOOD CONVERSATIONS
          MOVE BUSINESS <Sparkles size={14} />
        </div>
      </section>
      <section className="steps-section wrap" aria-labelledby="steps-title">
        <div className="section-label">A BETTER CHAT IN THREE STEPS</div>
        <div className="steps-heading">
          <h2 id="steps-title">
            From hello to <em>handled.</em>
          </h2>
          <p>Everything your team needs to make the next conversation count.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card">
            <span className="step-number">01</span>
            <MessageCircle size={23} />
            <h3>Meet them there</h3>
            <p>
              Give visitors a friendly way to reach a real person from any page.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">02</span>
            <Eye size={23} />
            <h3>Get the context</h3>
            <p>
              See what they need and where they are in their journey before you
              reply.
            </p>
          </article>
          <article className="step-card">
            <span className="step-number">03</span>
            <Sparkles size={23} />
            <h3>Make it personal</h3>
            <p>
              Pick up the conversation with a thoughtful answer that moves
              things forward.
            </p>
          </article>
        </div>
      </section>
      <section className="product-tour" aria-labelledby="tour-title">
        <div className="wrap product-tour-inner">
          <div className="product-copy">
            <div className="section-label">
              A CLEAR VIEW OF EVERY CONVERSATION
            </div>
            <h2 id="tour-title">
              Your whole chat operation,
              <br />
              <em>in one place.</em>
            </h2>
            <p>
              Keep an eye on visitors, open conversations, and team response
              times from a dashboard made to help you act quickly.
            </p>
            <ul className="tour-points">
              <li>
                <Monitor size={17} /> See what is happening across your
                workspace
              </li>
              <li>
                <Inbox size={17} /> Pick up open conversations without losing
                context
              </li>
              <li>
                <ChartNoAxesColumn size={17} /> Understand how your team is
                responding
              </li>
            </ul>
            <a className="button" href="https://v2.cruisethech.chat/">
              Explore the workspace <ArrowUpRight size={16} />
            </a>
          </div>
          <figure className="product-image-frame">
            <img
              src="/cruisechat.png"
              alt="Cruise Chat monitoring dashboard showing visitors, conversations, and response metrics"
              loading="lazy"
            />
            <figcaption>
              <span>
                <i /> LIVE WORKSPACE
              </span>
              <span>MONITORING / OVERVIEW</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="intro wrap" id="why">
        <div className="section-label">01 / THE GOOD STUFF</div>
        <div className="intro-copy">
          <h2>
            People don’t want
            <br />
            another <em>form.</em>
          </h2>
          <p>
            They want a real person, a useful answer, and a reason to stick
            around. Cruise makes that easy — for them and for you.
          </p>
          <a href="https://v2.cruisethech.chat/" className="under-link">
            Meet your new inbox <ArrowUpRight size={14} />
          </a>
        </div>
        <div className="intro-stamp">
          <span>
            HUMAN
            <br />
            FIRST
          </span>
          <b>
            <Sparkles size={24} />
          </b>
          <small>ALWAYS</small>
        </div>
      </section>
      <section className="features-section" id="features">
        <div className="wrap features-inner">
          <div className="section-label">02 / BUILT FOR THE MOMENT</div>
          <h2>
            Small touches.
            <br />
            <em>Big difference.</em>
          </h2>
          <div className="feature-grid">
            {features.map((f, i) => (
              <article className="feature-card" key={f.title}>
                <span className="feature-num">0{i + 1}</span>
                <div className="feature-icon">
                  <f.icon size={23} strokeWidth={1.7} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <a
                  href="https://v2.cruisethech.chat/"
                  aria-label={`Explore ${f.title}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        className="onboarding-section wrap"
        aria-labelledby="onboarding-title"
      >
        <div className="section-label">GETTING STARTED</div>
        <div className="onboarding-heading">
          <h2 id="onboarding-title">
            Ready before your next <em>hello.</em>
          </h2>
          <p>
            Go from a fresh workspace to your first live conversation in a few
            simple steps.
          </p>
        </div>
        <div className="onboarding-grid">
          <article>
            <span>01</span>
            <div>
              <MessageCircle size={20} />
              <h3>Create your workspace</h3>
              <p>
                Sign in to Cruise Chat and set up the space where your team will
                manage conversations.
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <Settings size={20} />
              <h3>Set up your chat</h3>
              <p>
                Choose how the chat experience should appear and add the details
                your visitors need.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <Users size={20} />
              <h3>Bring your team in</h3>
              <p>
                Invite the people who answer questions and agree on who is
                watching the inbox.
              </p>
            </div>
          </article>
          <article>
            <span>04</span>
            <div>
              <Sparkles size={20} />
              <h3>Say hello</h3>
              <p>
                Keep an eye on visitors, respond with context, and improve as
                you learn from real chats.
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className="faq-section" aria-labelledby="faq-title">
        <div className="wrap faq-inner">
          <div>
            <div className="section-label">A FEW QUICK ANSWERS</div>
            <h2 id="faq-title">
              Good to <em>know.</em>
            </h2>
            <p>
              Something else on your mind?{" "}
              <a href="mailto:support@cruisechat.com">
                Talk to our team <ArrowUpRight size={14} />
              </a>
            </p>
          </div>
          <div className="faq-list">
            <details>
              <summary>
                What is Cruise Chat for?<span>+</span>
              </summary>
              <p>
                Cruise Chat gives businesses a way to see who is visiting,
                answer questions in real time, and keep conversations organized
                for the team.
              </p>
            </details>
            <details>
              <summary>
                Can more than one person manage chats?<span>+</span>
              </summary>
              <p>
                Yes. Invite teammates to your workspace and coordinate replies
                from a shared conversation view.
              </p>
            </details>
            <details>
              <summary>
                How do I get started?<span>+</span>
              </summary>
              <p>
                Open the Cruise Chat workspace, create or access your account,
                then configure your chat and invite the people who will respond.
              </p>
            </details>
            <details>
              <summary>
                Where can I get help?<span>+</span>
              </summary>
              <p>
                Email{" "}
                <a href="mailto:support@cruisechat.com">
                  support@cruisechat.com
                </a>{" "}
                and our team can help with your questions.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="closing wrap" id="stories">
        <div className="closing-tag">
          YOUR NEXT GREAT CONVERSATION STARTS HERE
        </div>
        <h2>
          Make it easy to
          <br />
          <em>say hello.</em>
        </h2>
        <p>Set up your space, invite your team, and be there when it counts.</p>
        <a href="https://v2.cruisethech.chat/" className="button">
          Let’s get talking <ArrowUpRight size={16} />
        </a>
        <span className="closing-spark">
          <Sparkles size={92} strokeWidth={1} />
        </span>
      </section>
      <footer className="footer wrap">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-mark">
              <MessageCircle size={18} strokeWidth={2.5} />
            </span>
            <span>
              cruise<span className="brand-light">chat</span>
            </span>
          </a>
          <StoreBadges compact />
        </div>
        <div className="footer-legal">
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/delete-account">Delete account</a>
          <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>
        </div>
        <span>Good chats start here. © 2026 Cruise Chat</span>
      </footer>
      <button
        className="chat-launcher"
        onClick={() => setChatOpen(!chatOpen)}
        aria-label={chatOpen ? "Close chat" : "Open chat"}
      >
        {chatOpen ? (
          <X size={20} />
        ) : (
          <>
            <MessageCircle size={23} />
            <small>Say hello</small>
          </>
        )}
      </button>
      {chatOpen && (
        <div className="chat-popup">
          <div className="popup-head">
            <div className="float-avatar">C</div>
            <div>
              <b>Hey, welcome aboard!</b>
              <small>
                <i /> We’re around if you need us
              </small>
            </div>
            <button onClick={() => setChatOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>
          {sent ? (
            <div className="sent-state">
              <Sparkles size={24} />
              <b>Message sent!</b>
              <p>Someone from our team will be with you shortly.</p>
              <button
                onClick={() => {
                  setSent(false);
                  setMessage("");
                }}
              >
                Send another
              </button>
            </div>
          ) : (
            <>
              <div className="popup-greeting">
                Hi there!
                <br />
                What can we help you with?
              </div>
              <div className="popup-compose">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && message.trim() && setSent(true)
                  }
                  placeholder="Type your message…"
                  aria-label="Type your message"
                />
                <button
                  disabled={!message.trim()}
                  onClick={() => setSent(true)}
                  aria-label="Send message"
                >
                  <ArrowUp size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}
function StoreBadges({ compact = false }) {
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
        href="https://play.google.com/store/search?q=Cruise%20Chat&c=apps"
        target="_blank"
        rel="noreferrer"
        aria-label="Search Cruise Chat on Google Play"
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
export default App;
