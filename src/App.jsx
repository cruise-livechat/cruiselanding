import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChartNoAxesColumn,
  Clock3,
  Ellipsis,
  Eye,
  Inbox,
  MessageCircle,
  Monitor,
  Settings,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import "./App.css";
import { SiteFooter, SiteNav, StoreBadges } from "./components/SiteChrome.jsx";
import {
  APP_URL,
  prefersReducedMotion,
  useStoredTheme,
} from "./components/site.js";
import TermsPage from "./pages/TermsPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import DeleteAccountPage from "./pages/DeleteAccountPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
const appFeatures = [
  {
    image: "/homecc.jpg",
    alt: "Cruise Chat home screen with a workspace overview and conversation activity",
    eyebrow: "YOUR WORKSPACE, AT A GLANCE",
    badge: "2 OPEN CHATS",
    title: "Know what needs you",
    text: "See open conversations, current visitors, and chat activity as soon as you open the app.",
    points: ["Live workspace overview", "Quick access to your team tools"],
  },
  {
    image: "/inboxcc.jpg",
    alt: "Cruise Chat inbox screen listing customer conversations",
    eyebrow: "EVERY CHAT IN ONE INBOX",
    badge: "REPLY READY",
    title: "Pick up the conversation",
    text: "Move between open, pending, and closed chats, reply from anywhere, and use saved replies for common questions.",
    points: ["Open, pending, and closed chats", "Saved replies for faster answers"],
  },
  {
    image: "/visitoorcc.jpg",
    alt: "Cruise Chat live visitors screen with visitor activity and profiles",
    eyebrow: "LIVE VISITOR ACTIVITY",
    badge: "8 ONLINE NOW",
    title: "Say hello with context",
    text: "See who is browsing and open visitor details before you reach out, so every hello feels relevant.",
    points: ["See who is online now", "Check visitor details and activity"],
  },
];
const ONBOARDING = [
  {
    icon: MessageCircle,
    title: "Create or join a workspace",
    text: "New to Cruisechat? Create your account and workspace. Already on a team? Sign in and choose your workspace.",
    tag: "START HERE",
  },
  {
    icon: Settings,
    title: "Add your website",
    text: "Add your site in the app, then copy the chat snippet and place it on your website to go live.",
    tag: "MAKE IT LIVE",
  },
  {
    icon: Users,
    title: "Bring your team in",
    text: "Invite the people who answer customers and agree on who is keeping an eye on new chats.",
    tag: "IF YOU HAVE A TEAM",
  },
  {
    icon: Sparkles,
    title: "Reply from wherever you are",
    text: "Pick up a conversation, use a saved reply, or check live visitor details before you say hello.",
    tag: "YOU’RE READY",
  },
];

const SECTIONS = [
  ["why", "Why Cruise"],
  ["features", "What you can do"],
  ["onboarding-title", "Getting started"],
  ["stories", "For your team"],
];
const HERO_WORDS = [
  "move things forward.",
  "earn another visit.",
  "make someone’s day.",
  "build real trust.",
];
const HERO_REPLY = "I have a quick question…";

function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/terms") return <TermsPage />;
  if (path === "/privacy") return <PrivacyPage />;
  if (path === "/delete-account") return <DeleteAccountPage />;
  if (path === "/contact") return <ContactPage />;
  return <Landing />;
}

function Landing() {
  const [dark, toggleTheme] = useStoredTheme();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatSeen, setChatSeen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [active, setActive] = useState("");
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [word, setWord] = useState(0);
  const [typed, setTyped] = useState(prefersReducedMotion() ? HERO_REPLY.length : 0);

  // highlight the section in view; reveal sections as they arrive
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (e) => e.isIntersecting && setActive(e.target.dataset.spy),
        ),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id);
      const target = el?.closest("section") ?? el;
      if (!target) return;
      target.dataset.spy = id;
      spy.observe(target);
    });
    const blocks = document.querySelectorAll(".reveal");
    if (prefersReducedMotion()) {
      blocks.forEach((el) => el.classList.add("shown"));
      return () => spy.disconnect();
    }
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            reveal.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    blocks.forEach((el) => reveal.observe(el));
    return () => {
      spy.disconnect();
      reveal.disconnect();
    };
  }, []);

  // hero: rotate the highlighted word and type the visitor's reply
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rotate = setInterval(
      () => setWord((w) => (w + 1) % HERO_WORDS.length),
      2800,
    );
    let i = 0;
    let typer;
    const start = setTimeout(() => {
      typer = setInterval(() => {
        i += 1;
        setTyped(i);
        if (i >= HERO_REPLY.length) clearInterval(typer);
      }, 55);
    }, 1400);
    return () => {
      clearInterval(rotate);
      clearTimeout(start);
      clearInterval(typer);
    };
  }, []);

  // Esc closes the chat
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setChatOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rotateScreens = window.setInterval(() => {
      setActiveFeatureIndex((index) => (index + 1) % appFeatures.length);
    }, 3000);
    return () => window.clearInterval(rotateScreens);
  }, []);

  // hero art drifts a little with the pointer, each layer at its own depth
  const heroArt = useRef(null);
  useEffect(() => {
    const art = heroArt.current;
    const hero = art?.closest(".hero");
    if (!art || !hero || prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    let frame = 0;
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        art.style.setProperty("--px", x.toFixed(3));
        art.style.setProperty("--py", y.toFixed(3));
      });
    };
    const leave = () => {
      art.style.setProperty("--px", "0");
      art.style.setProperty("--py", "0");
    };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  const toggleChat = () => {
    setChatOpen(!chatOpen);
    setChatSeen(true);
  };

  const activeFeature = appFeatures[activeFeatureIndex];

  return (
    <main className={dark ? "site dark" : "site"}>
      <SiteNav
        links={SECTIONS.map(([id, label]) => [`#${id}`, label, id])}
        active={active}
        dark={dark}
        onToggleTheme={toggleTheme}
        brandHref="#top"
      />
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> LIVE CHAT, WITH A HUMAN TOUCH
          </div>
          <h1 aria-label={`A quick hello can ${HERO_WORDS[word]}`}>
            <span aria-hidden="true">
              A quick hello can
              <br />
              <em className="word-swap">
                {HERO_WORDS.map((w, i) => (
                  <span key={w} className={i === word ? "on" : undefined}>
                    {w}
                  </span>
                ))}
              </em>
            </span>
          </h1>
          <p className="hero-lede">
            Give every visitor the context to get a thoughtful answer, right
            when a conversation could make a difference.
          </p>
          <div className="hero-actions">
            <a className="button" href={APP_URL}>
              Start your workspace <ArrowUpRight size={15} />
            </a>
            <a className="text-link" href="#why">
              See how Cruise works <ArrowDown size={14} />
            </a>
          </div>
          <StoreBadges />
          <div className="proof">
            <span className="proof-status">
              <i /> SMALL TEAMS, BETTER CONVERSATIONS
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          ref={heroArt}
          aria-label="Cruise Chat dashboard preview"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="sun-shape" />
          <div className="dashboard-window">
            <div className="dash-top">
              <div className="dash-brand">
                <span className="mini-mark">
                  <img src="/icon.svg" alt="" />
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
                    <small className="big-stat"><CountUp to={8} pad={2} /></small>
                    <small>Exploring your site right now</small>
                  </div>
                  <div className="dash-card">
                    <div className="card-icon green">
                      <MessageCircle size={16} />
                    </div>
                    <b>Active chats</b>
                    <small className="big-stat"><CountUp to={2} pad={2} /></small>
                    <small>0 awaiting a reply</small>
                  </div>
                  <div className="dash-card">
                    <div className="card-icon purple">
                      <Clock3 size={16} />
                    </div>
                    <b>First response</b>
                    <small className="big-stat"><CountUp to={28} suffix="s" /></small>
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
              <span className="typed">
                {HERO_REPLY.slice(0, typed)}
                {typed < HERO_REPLY.length && <i className="caret" />}
              </span>
              <ArrowUp size={13} />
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
      <section className="promise-strip wrap" aria-label="Cruise Chat benefits">
        <div className="promise-intro">
          <span>GOOD SERVICE STARTS WITH</span>
          <b>being there.</b>
        </div>
        <div>
          <Eye size={18} />
          <b>Know who’s visiting</b>
        </div>
        <div>
          <Inbox size={18} />
          <b>Keep chats together</b>
        </div>
        <div>
          <MessageCircle size={18} />
          <b>Reply like a human</b>
        </div>
      </section>
      <section className="steps-section wrap reveal" aria-labelledby="steps-title">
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
      <section className="intro wrap reveal" id="why">
        <div className="section-label">01 / THE GOOD STUFF</div>
        <div className="intro-copy">
          <h2>
            A little attention
            <br />
            goes a <em>long way.</em>
          </h2>
          <p>
            When someone lands on your site, the right conversation can turn a
            question into confidence. Cruise helps your team notice the moment
            and respond with the context to make it count.
          </p>
          <a href="#features" className="under-link">
            Find your team’s rhythm <ArrowUpRight size={14} />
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
      <section className="features-section reveal" id="features" aria-labelledby="features-title">
        <div className="wrap features-inner">
          <div className="section-label">02 / THREE VIEWS. ONE CLOSE CONNECTION.</div>
          <div className="app-showcase">
            <div className="showcase-copy">
              <span className="showcase-overline">CRUISECHAT, ON THE GO</span>
              <h2 id="features-title">Your support desk,<br /><em>in your pocket.</em></h2>
              <p className="showcase-intro">A quick check-in is all it takes to know what’s happening and what needs a human reply.</p>
              <div className="showcase-tabs" role="group" aria-label="Choose an app screen">
                {appFeatures.map((feature, i) => (
                  <button
                    className={i === activeFeatureIndex ? "showcase-tab active" : "showcase-tab"}
                    type="button"
                    key={feature.title}
                    aria-pressed={i === activeFeatureIndex}
                    onClick={() => setActiveFeatureIndex(i)}
                  >
                    <span className="showcase-tab-number">0{i + 1}</span>
                    <span>{feature.title}</span>
                    <ArrowUpRight size={15} />
                  </button>
                ))}
              </div>
              <div className="showcase-detail" key={activeFeature.title}>
                <span className="app-feature-eyebrow">{activeFeature.eyebrow}</span>
                <p>{activeFeature.text}</p>
                <div className="showcase-points">
                  {activeFeature.points.map((point) => <span key={point}><i />{point}</span>)}
                </div>
              </div>
              <a
                className="button feature-download"
                href="https://play.google.com/store/apps/details?id=com.cruisethech.chat"
                target="_blank"
                rel="noreferrer"
              >
                Download the app <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="showcase-stage" aria-live="polite">
              <div className="showcase-grid-glow" />
              <div className="showcase-orbit showcase-orbit-one" />
              <div className="showcase-orbit showcase-orbit-two" />
              <div className="showcase-caption"><span><i /> APP PREVIEW</span><b>{activeFeature.badge}</b></div>
              <div className="showcase-phone" key={activeFeature.image}>
                <span className="phone-speaker" />
                <img src={activeFeature.image} alt={activeFeature.alt} />
              </div>
              <div className="showcase-float showcase-float-top">
                <span className="showcase-float-icon"><Eye size={16} /></span>
                <span><small>LIVE ON YOUR SITE</small><b>Visitors are here</b></span>
                <i className="showcase-live-dot" />
              </div>
              <div className="showcase-float showcase-float-bottom">
                <span className="showcase-float-icon orange"><MessageCircle size={16} /></span>
                <span><small>WHEN THEY NEED YOU</small><b>Reply from anywhere</b></span>
                <ArrowUpRight size={15} />
              </div>
              <span className="showcase-stamp">ALWAYS<br />WITH YOU</span>
            </div>
          </div>
        </div>
      </section>
      <section
        className="onboarding-section wrap reveal"
        aria-labelledby="onboarding-title"
      >
        <div className="section-label">GETTING STARTED</div>
        <div className="onboarding-heading">
          <h2 id="onboarding-title">
            From first setup to <em>first reply.</em>
          </h2>
          <p>
            Set up Cruisechat from your phone, or sign in and jump straight into your team’s inbox.
          </p>
        </div>
        <div className="step-stack">
          {ONBOARDING.map((step, i) => (
            <article className="stack-card" key={step.title} style={{ "--i": i }}>
              <span className="stack-num">0{i + 1}</span>
              <div className="stack-body">
                <span className="stack-icon">
                  <step.icon size={22} />
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <span className="stack-tag">
                <span>{step.tag}</span>
                <b>STEP {i + 1} OF {ONBOARDING.length}</b>
              </span>
            </article>
          ))}
        </div>
        <p className="onboarding-signin">
          Already set up? <a href={APP_URL}>Sign in and open your inbox <ArrowUpRight size={14} /></a>
        </p>
      </section>
      <section className="faq-section reveal" aria-labelledby="faq-title">
        <div className="wrap faq-inner">
          <div>
            <div className="section-label">A FEW QUICK ANSWERS</div>
            <h2 id="faq-title">
              Good to <em>know.</em>
            </h2>
            <p>
              Something else on your mind?{" "}
              <a href="/contact">
                Talk to our team <ArrowUpRight size={14} />
              </a>
            </p>
          </div>
          <div className="faq-list">
            <details name="faq" open>
              <summary>
                What is Cruise Chat for?<span>+</span>
              </summary>
              <p>
                Cruise Chat gives businesses a way to see who is visiting,
                answer questions in real time, and keep conversations organized
                for the team.
              </p>
            </details>
            <details name="faq">
              <summary>
                Can more than one person manage chats?<span>+</span>
              </summary>
              <p>
                Yes. Invite teammates to your workspace and coordinate replies
                from a shared conversation view.
              </p>
            </details>
            <details name="faq">
              <summary>
                How do I get started?<span>+</span>
              </summary>
              <p>
                Open the Cruise Chat workspace, create or access your account,
                then configure your chat and invite the people who will respond.
              </p>
            </details>
            <details name="faq">
              <summary>
                Where can I get help?<span>+</span>
              </summary>
              <p>
                Visit our <a href="/contact">contact page</a> to send a message
                to our team.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="closing wrap reveal" id="stories">
        <div className="closing-tag">
          YOUR NEXT GREAT CONVERSATION STARTS HERE
        </div>
        <h2>
          Make it easy to
          <br />
          <em>say hello.</em>
        </h2>
        <p>Set up your space, invite your team, and be there when it counts.</p>
        <a href={APP_URL} className="button">
          Let’s get talking <ArrowUpRight size={16} />
        </a>
        <span className="closing-spark">
          <Sparkles size={92} strokeWidth={1} />
        </span>
      </section>
      <SiteFooter brandHref="#top" />
      <button
        className="chat-launcher"
        onClick={toggleChat}
        aria-label={chatOpen ? "Close chat" : "Open chat"}
      >
        {chatOpen ? (
          <X size={20} />
        ) : (
          <>
            <MessageCircle size={23} />
            <small>Say hello</small>
            {!chatSeen && (
              <b className="unread" aria-label="1 new message">
                1
              </b>
            )}
          </>
        )}
      </button>
      {chatOpen && (
        <div className="chat-popup" role="dialog" aria-label="Chat with Cruise Chat">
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
                  autoFocus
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
// Counts up from zero once, shortly after the dashboard settles in.
function CountUp({ to, pad = 0, suffix = "", delay = 1300 }) {
  const [n, setN] = useState(() => (prefersReducedMotion() ? to : 0));
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const timer = setTimeout(() => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1100);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    // make sure we always land on the real number, even if frames are throttled
    const settle = setTimeout(() => setN(to), delay + 1300);
    return () => {
      clearTimeout(timer);
      clearTimeout(settle);
      cancelAnimationFrame(frame);
    };
  }, [to, delay]);
  return (
    <>
      {String(n).padStart(pad, "0")}
      {suffix}
    </>
  );
}

export default App;
