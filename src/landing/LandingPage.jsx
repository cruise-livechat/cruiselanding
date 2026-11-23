import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bell,
  Check,
  Clock3,
  Eye,
  HeartHandshake,
  Inbox,
  MessageCircle,
  Monitor,
  Plus,
  Sparkles,
  UserPlus,
  Users,
  X,
  Zap,
} from "lucide-react";
import "./landing.css";
import { APP_URL, SUPPORT_EMAIL, useTheme } from "./site.js";
import { Logo, SiteFooter, ThemeToggle } from "./SiteChrome.jsx";


const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- data ---------- */

const NAV = [
  ["#inside", "Inside the app"],
  ["#features", "Features"],
  ["#how", "How it works"],
  ["#apps", "Mobile apps"],
  ["#faq", "FAQ"],
];

const WORDS = ["visitor.", "question.", "sale.", "customer."];

const SCENES = [
  {
    page: "Home",
    path: "/",
    where: "Lagos, NG",
    time: "1m 12s",
    visitor: "Hi! Are you open on weekends?",
    agent: "We are. Saturdays 9 to 5. Want me to book you in?",
    done: "Answered in 24s",
  },
  {
    page: "Shipping",
    path: "/shipping",
    where: "Abuja, NG",
    time: "3m 40s",
    visitor: "How long does delivery to Abuja take?",
    agent: "Usually 2 to 3 days. I can check a date for your order if you like.",
    done: "Answered in 31s",
  },
  {
    page: "Checkout",
    path: "/checkout",
    where: "Accra, GH",
    time: "6m 05s",
    visitor: "Can I pay on delivery?",
    agent: "Yes. Pick “Pay on delivery” at the last step. I’m here if you get stuck.",
    done: "Sale saved in 19s",
  },
  {
    page: "Orders",
    path: "/orders",
    where: "London, UK",
    time: "2m 18s",
    visitor: "My order hasn’t arrived yet 😕",
    agent: "Sorry, Ada. I can see it’s out for delivery and should reach you today.",
    done: "Resolved in 28s",
  },
];

const STORY = [
  {
    eyebrow: "Monitoring",
    icon: Monitor,
    title: "See what’s happening, right now.",
    text: "Visitors online, open conversations and response times on one screen. You know where you’re needed before anyone asks.",
    pills: ["Visitors online", "Active chats", "First response"],
    callout: "8 visitors online · 2 active chats",
  },
  {
    eyebrow: "Inbox",
    icon: Inbox,
    title: "Every conversation in one tidy inbox.",
    text: "Pick up open chats without losing the thread. Your whole team works from the same place, so nothing slips.",
    pills: ["Shared inbox", "Open and closed", "No lost threads"],
    callout: "2 open conversations · 0 awaiting reply",
  },
  {
    eyebrow: "Visitors",
    icon: Eye,
    title: "Know who you’re talking to.",
    text: "See which page someone is on and how long they’ve been around, so every answer starts with context.",
    pills: ["Current page", "Time on site", "Where they’re from"],
    callout: "Visitor on /checkout · 6 minutes on site",
  },
  {
    eyebrow: "Reports",
    icon: BarChart3,
    title: "Learn how your team is doing.",
    text: "Track how quickly you reply and how busy things get, then use what you learn to get even better.",
    pills: ["Response times", "Chat volume", "Team activity"],
    callout: "First response · 28s. That’s quick.",
  },
];

const PROMISES = [
  {
    icon: Eye,
    color: "var(--t-orange)",
    title: "See the whole story",
    text: "Know who’s on your site, what they’re looking at, and where they need a hand.",
  },
  {
    icon: Zap,
    color: "var(--t-green)",
    title: "Jump in at the right moment",
    text: "Turn a curious visit into a real conversation with a little well-timed help.",
  },
  {
    icon: HeartHandshake,
    color: "var(--t-blue)",
    title: "Keep every reply human",
    text: "One tidy inbox for your team, with context that makes every answer feel personal.",
  },
];

const FAQ = [
  [
    "What is Cruise Chat for?",
    "Cruise Chat gives businesses a way to see who is visiting, answer questions in real time, and keep conversations organised for the team.",
  ],
  [
    "Can more than one person manage chats?",
    "Yes. Invite teammates to your workspace and coordinate replies from a shared conversation view.",
  ],
  [
    "How do I get started?",
    "Open the Cruise Chat workspace, create or access your account, then set up your chat and invite the people who will respond.",
  ],
  [
    "Is there a mobile app?",
    "Yes. Cruise Chat is on the App Store and Google Play, so you can answer visitors from your phone.",
  ],
  [
    "Where can I get help?",
    `Email ${SUPPORT_EMAIL} and our team will help with your questions.`,
  ],
];

/* ---------- hooks ---------- */

function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = root.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window) || reduceMotion()) {
      els.forEach((el) => el.classList.add("in-view"));
      return;
    }
    els.forEach((el) => {
      if (el.style.getPropertyValue("--d") || !el.parentElement) return;
      const sibs = [...el.parentElement.children].filter((c) =>
        c.classList.contains("rv"),
      );
      const i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--d", `${Math.min(i, 6) * 0.07}s`);
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}

function useScrolledPast(px) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => setPast(window.scrollY > px);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [px]);
  return past;
}

/* ---------- pieces ---------- */

function StoreBadges({ compact = false }) {
  return (
    <div className={compact ? "stores compact" : "stores"}>
      <a
        className="store"
        href="https://apps.apple.com/search?term=Cruise%20Chat"
        target="_blank"
        rel="noreferrer"
        aria-label="Find Cruise Chat on the App Store"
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
        className="store"
        href="https://play.google.com/store/search?q=Cruise%20Chat&c=apps"
        target="_blank"
        rel="noreferrer"
        aria-label="Find Cruise Chat on Google Play"
      >
        <svg viewBox="0 0 22 24" aria-hidden="true">
          <path fill="#34a853" d="M2 1.5 13 12 2 22.5c-.5-.3-.8-.8-.8-1.5V3c0-.7.3-1.2.8-1.5Z" />
          <path fill="#4285f4" d="m14 13 3 3-12 7 9-10Z" />
          <path fill="#fbbc04" d="m14 11 3-3 4.2 2.5c1 .6 1 1.4 0 2L17 15l-3-4Z" />
          <path fill="#ea4335" d="m5 1 12 7-3 3L5 1Z" />
        </svg>
        <span>
          <small>Get it on</small>
          <b>Google Play</b>
        </span>
      </a>
    </div>
  );
}

/* Animated preview: a website with the Cruise Chat widget, and the agent's view of the visitor. */
function ChatStage({ onScene }) {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(0); // bumps to restart the same scene
  const [step, setStep] = useState(0); // 0 empty, 1 visitor, 2 typing, 3 agent, 4 done

  useEffect(() => {
    onScene?.(i);
    const ids = [];
    const at = (fn, ms) => ids.push(setTimeout(fn, ms));
    if (reduceMotion()) {
      at(() => setStep(4), 0);
    } else {
      at(() => setStep(0), 0);
      at(() => setStep(1), 500);
      at(() => setStep(2), 1500);
      at(() => setStep(3), 2900);
      at(() => setStep(4), 3600);
      at(() => setI((n) => (n + 1) % SCENES.length), 7400);
    }
    return () => ids.forEach(clearTimeout);
  }, [i, run, onScene]);

  const play = (n) => {
    setStep(0);
    setI(n);
    setRun((r) => r + 1);
  };

  const s = SCENES[i];
  return (
    <div className="window" aria-label="Example of a Cruise Chat conversation">
      <div className="win-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="url">yourstore.com{s.path}</span>
        <span className="live">
          <i /> Live
        </span>
      </div>
      <div className="win-body">
        <div className="site-mock" aria-hidden="true">
          <span className="sk title" />
          <span className="sk" />
          <span className="sk short" />
          <div className="sk-grid">
            <span />
            <span />
            <span />
          </div>
          <span className="sk-tag">{s.page} page</span>
        </div>

        <div className="widget">
          <div className="w-head">
            <span className="w-av">C</span>
            <div>
              <b>We’re here for you</b>
              <small>
                <i /> Usually replies in minutes
              </small>
            </div>
          </div>
          <div className="w-msgs" key={i}>
            {step >= 1 && <div className="msg v">{s.visitor}</div>}
            {step === 2 && (
              <div className="msg a typing" aria-label="Agent is typing">
                <i />
                <i />
                <i />
              </div>
            )}
            {step >= 3 && <div className="msg a">{s.agent}</div>}
          </div>
          <div className="w-compose" aria-hidden="true">
            <span>Type your message…</span>
            <b>
              <ArrowUp size={13} />
            </b>
          </div>
        </div>

        <aside className="ctx" aria-label="What your team sees">
          <span className="ctx-lab">
            <Eye size={13} /> Your team sees
          </span>
          <dl>
            <div>
              <dt>Page</dt>
              <dd>{s.path}</dd>
            </div>
            <div>
              <dt>From</dt>
              <dd>{s.where}</dd>
            </div>
            <div>
              <dt>On site</dt>
              <dd>{s.time}</dd>
            </div>
          </dl>
          <div className={step >= 4 ? "ctx-ok on" : "ctx-ok"}>
            <Check size={14} /> {s.done}
          </div>
        </aside>
      </div>
      <div className="scenes" role="group" aria-label="Choose an example">
        {SCENES.map((sc, n) => (
          <button
            key={sc.page}
            type="button"
            aria-pressed={n === i}
            onClick={() => play(n)}
          >
            {sc.page}
          </button>
        ))}
      </div>
    </div>
  );
}

function Hero({ onToggleTheme }) {
  const [word, setWord] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="hero" id="top">
      <div className="aurora" aria-hidden="true">
        <i className="sw1" />
        <i className="sw2" />
        <i className="sw3" />
        <i className="sw4" />
        <span className="stars" />
        <span className="grain" />
      </div>
      <div className="in">
        <nav className="nav" aria-label="Main">
          <a href="#top" aria-label="Cruise Chat home">
            <Logo />
          </a>
          <div className={menuOpen ? "nav-links open" : "nav-links"}>
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-right">
            <ThemeToggle onToggle={onToggleTheme} />
            <a className="link login" href={APP_URL}>
              Log in
            </a>
            <a className="btn btn-accent btn-sm sign" href={APP_URL}>
              Get started free
            </a>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X /> : <span className="burger" />}
            </button>
          </div>
        </nav>

        <div className="hero-center">
          <a className="badge" href="#apps">
            <span className="b-ic">
              <Sparkles />
            </span>
            <span className="b-tx">
              <strong>Cruise Chat on your phone</strong>
              <span>iOS and Android</span>
            </span>
            <em>New</em>
            <span className="b-go">
              <ArrowRight />
            </span>
          </a>
          <h1 aria-label="Be there for every visitor, question, sale and customer.">
            <span aria-hidden="true">
              <span className="l1">Be there for every</span>
              <span className="rot">
                {WORDS.map((w, n) => (
                  <span
                    key={w}
                    className={
                      n === word
                        ? "on"
                        : n === (word + WORDS.length - 1) % WORDS.length
                          ? "off"
                          : ""
                    }
                  >
                    {w}
                  </span>
                ))}
              </span>
            </span>
          </h1>
          <p className="sub">
            Your visitors have questions. Your team has answers. Cruise Chat
            brings them together, right when it matters.
          </p>
          <div className="hero-cta">
            <a className="btn btn-accent" href={APP_URL}>
              Start a conversation <ArrowRight />
            </a>
            <a className="link" href="#inside">
              See how it works
            </a>
          </div>
        </div>

        <div className="stage">
          <ChatStage onScene={setWord} />
        </div>

        <div className="stats" aria-label="Cruise Chat at a glance">
          <div className="stat rv">
            <b>1</b>
            <span>shared inbox for your whole team</span>
          </div>
          <div className="stat rv">
            <b>Live</b>
            <span>view of who’s on your site</span>
          </div>
          <div className="stat rv">
            <b>2</b>
            <span>mobile apps, iOS and Android</span>
          </div>
          <div className="stat rv">
            <b>0</b>
            <span>forms for your visitors to fill</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function Ribbons() {
  const a = ["Live chat", "Shared inbox", "Visitor monitoring", "Team reports", "Mobile apps", "Agents and roles"];
  const b = ["Reply in seconds", "Context on every chat", "Human first", "No forms", "Works on any page", "Made for real people"];
  return (
    <div className="ribbons" aria-hidden="true">
      <div className="rib a">
        <div className="track">
          {[...a, ...a].map((t, n) => (
            <span key={n}>{t}</span>
          ))}
        </div>
      </div>
      <div className="rib b">
        <div className="track">
          {[...b, ...b].map((t, n) => (
            <span key={n}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Story() {
  const [on, setOn] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setOn(Number(e.target.dataset.i));
        }),
      {
        rootMargin:
          window.innerWidth <= 860 ? "-55% 0px -35% 0px" : "-42% 0px -42% 0px",
      },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const Icon = STORY[on].icon;
  return (
    <section id="inside">
      <div className="in">
        <div className="head rv">
          <span className="eyebrow">Inside the app</span>
          <h2>Scroll down and see your workspace at work.</h2>
        </div>
        <div className="story-grid">
          <div className="story-visual">
            <figure className="shot">
              <img
                src="/cruisechat.png"
                alt="Cruise Chat monitoring dashboard showing visitors, conversations and response times"
                loading="lazy"
              />
              <figcaption className="callout" key={on}>
                <span className="ico">
                  <Icon />
                </span>
                <span>
                  <small>{STORY[on].eyebrow}</small>
                  <b>{STORY[on].callout}</b>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="story-steps">
            {STORY.map((s, n) => (
              <article
                key={s.eyebrow}
                className={on === n ? "story-step on" : "story-step"}
                data-i={n}
                ref={(el) => {
                  refs.current[n] = el;
                }}
              >
                <span className="eyebrow">{s.eyebrow}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="pills">
                  {s.pills.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const Arrow = () => (
  <span className="arrow">
    <ArrowRight />
  </span>
);

function Features() {
  return (
    <section id="features" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head rv">
          <span className="eyebrow">What you can do</span>
          <h2>Everything your team needs to make the next chat count.</h2>
          <p>
            One workspace for live chat, visitors, your team and the numbers
            behind it. Small touches, big difference.
          </p>
        </div>
        <div className="bento">
          <a className="tile t-or w4 rv" href={APP_URL}>
            <span className="ico">
              <MessageCircle />
            </span>
            <h3>Live chat on any page</h3>
            <p>
              Give visitors a friendly way to reach a real person, wherever they
              are on your site. No forms, no waiting for an email.
            </p>
            <div className="bubbles" aria-hidden="true">
              <span className="v">Hello there! I have a quick question…</span>
              <span className="a">Hi! Happy to help. What do you need?</span>
            </div>
            <div className="go">
              <span>Say hello from any page</span>
              <Arrow />
            </div>
          </a>
          <a className="tile t-bl rv" href={APP_URL}>
            <span className="ico">
              <Eye />
            </span>
            <h3>Visitor monitoring</h3>
            <p>See who’s on your site and what they’re looking at.</p>
            <ul className="visitors" aria-hidden="true">
              <li>
                <i /> /pricing <small>2m</small>
              </li>
              <li>
                <i /> /checkout <small>6m</small>
              </li>
              <li>
                <i /> /blog <small>1m</small>
              </li>
            </ul>
            <div className="go">
              <span>Know before they ask</span>
              <Arrow />
            </div>
          </a>
          <a className="tile t-am w3 rv" href={APP_URL}>
            <span className="ico">
              <Inbox />
            </span>
            <h3>One shared inbox</h3>
            <p>
              Every conversation in one place, so your team can pick up any chat
              without losing context.
            </p>
            <div className="convos" aria-hidden="true">
              <span>
                <b>Ada</b> My order hasn’t arrived… <em>Open</em>
              </span>
              <span>
                <b>Tunde</b> Do you ship to Kano? <em className="ok">Replied</em>
              </span>
            </div>
            <div className="go">
              <span>Nothing slips through</span>
              <Arrow />
            </div>
          </a>
          <a className="tile t-pu w3 rv" href={APP_URL}>
            <span className="ico">
              <Users />
            </span>
            <h3>Your team, organised</h3>
            <p>
              Invite the people who answer questions and agree on who’s watching
              the inbox.
            </p>
            <div className="team" aria-hidden="true">
              <b>J</b>
              <b>M</b>
              <b>A</b>
              <b className="more">
                <Plus size={14} />
              </b>
            </div>
            <div className="go">
              <span>Agents and settings in one place</span>
              <Arrow />
            </div>
          </a>
          <a className="tile t-gr w6 strip rv" href={APP_URL}>
            <span className="ico">
              <BarChart3 />
            </span>
            <div className="txt">
              <h3>Reports that help you improve</h3>
              <p>See how quickly you reply and how busy things get.</p>
              <div className="mini">
                <span>First response</span>
                <span>Open conversations</span>
                <span>Visitors online</span>
                <span>Active chats</span>
              </div>
            </div>
            <div className="go">
              <span>Learn from real chats</span>
              <Arrow />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head rv">
          <span className="eyebrow">How it works</span>
          <h2>Three steps. Ready before your next hello.</h2>
        </div>
        <div className="stack">
          <div className="scard" style={{ "--i": 0 }}>
            <div className="num">1</div>
            <div>
              <h3>Create your workspace</h3>
              <p>
                Sign in to Cruise Chat and set up the space where your team will
                manage conversations.
              </p>
            </div>
          </div>
          <div className="scard" style={{ "--i": 1 }}>
            <div className="num">2</div>
            <div>
              <h3>Set up your chat</h3>
              <p>
                Choose how the chat should look and add the details your
                visitors need.
              </p>
              <div className="pay">
                <span>Greeting</span>
                <span>Look and feel</span>
                <span>Your details</span>
              </div>
            </div>
          </div>
          <div className="scard" style={{ "--i": 2 }}>
            <div className="num">3</div>
            <div>
              <h3>Bring your team in and say hello</h3>
              <p>
                Invite your teammates, keep an eye on visitors, and reply with
                context from the very first chat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section style={{ paddingTop: 0 }}>
      <div className="in">
        <div className="head rv">
          <span className="eyebrow">Why teams stay</span>
          <h2>People don’t want another form.</h2>
          <p>
            They want a real person, a useful answer, and a reason to stick
            around. Cruise Chat makes that easy, for them and for you.
          </p>
        </div>
        <div className="promises">
          {PROMISES.map((p) => (
            <div className="promise rv" key={p.title}>
              <span className="ico" style={{ "--fg": p.color }}>
                <p.icon />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Apps() {
  return (
    <div className="apps-wrap" id="apps">
      <section>
        <div className="in apps-grid">
          <div>
            <span className="eyebrow">Mobile apps</span>
            <h2 className="h2 rv">Take the inbox with you.</h2>
            <p className="lead rv">
              Answer visitors from your phone, wherever you are. Get notified
              when someone says hello, and reply before they leave your site.
            </p>
            <div className="tags">
              <span>Instant notifications</span>
              <span>Same inbox</span>
              <span>iOS</span>
              <span>Android</span>
            </div>
            <StoreBadges />
          </div>
          <div className="notif-stack rv" aria-hidden="true">
            <div className="notif">
              <span className="n-ic">
                <Bell size={16} />
              </span>
              <div>
                <b>New chat from /checkout</b>
                <small>“Can I pay on delivery?”</small>
              </div>
              <em>now</em>
            </div>
            <div className="notif">
              <span className="n-ic g">
                <Check size={16} />
              </span>
              <div>
                <b>Conversation resolved</b>
                <small>Ada · answered in 28s</small>
              </div>
              <em>2m</em>
            </div>
            <div className="notif">
              <span className="n-ic b">
                <Clock3 size={16} />
              </span>
              <div>
                <b>8 visitors online</b>
                <small>2 active chats · 0 waiting</small>
              </div>
              <em>5m</em>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Faq() {
  return (
    <section id="faq">
      <div className="in">
        <div className="head rv">
          <span className="eyebrow">FAQ</span>
          <h2>Good to know.</h2>
          <p>
            Something else on your mind?{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>Talk to our team</a>.
          </p>
        </div>
        <div className="faq">
          {FAQ.map(([q, a], n) => (
            <details key={q} open={n === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <div className="final-wrap">
      <div className="in">
        <div className="final">
          <span className="shape f-ring" />
          <span className="shape f-dot" />
          <h2>Your next great conversation starts here.</h2>
          <p>
            Set up your space, invite your team, and be there when it counts.
          </p>
          <div className="hero-cta">
            <a className="btn btn-ink" href={APP_URL}>
              Get started free <ArrowRight />
            </a>
            <a className="link" href={APP_URL}>
              Log in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatLauncher() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const send = () => message.trim() && setSent(true);
  return (
    <>
      <button
        className="launcher"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X size={20} /> : <MessageCircle size={23} />}
      </button>
      {open && (
        <div className="popup" role="dialog" aria-label="Chat with Cruise Chat">
          <div className="w-head">
            <span className="w-av">C</span>
            <div>
              <b>Hey, welcome aboard!</b>
              <small>
                <i /> We’re around if you need us
              </small>
            </div>
          </div>
          {sent ? (
            <div className="sent">
              <Sparkles size={24} />
              <b>Message sent!</b>
              <p>Someone from our team will be with you shortly.</p>
              <button
                type="button"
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
              <div className="w-msgs">
                <div className="msg a">Hi there! What can we help you with?</div>
              </div>
              <div className="p-compose">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type your message…"
                  aria-label="Type your message"
                />
                <button
                  type="button"
                  disabled={!message.trim()}
                  onClick={send}
                  aria-label="Send message"
                >
                  <ArrowUp size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default function LandingPage() {
  const root = useRef(null);
  const [theme, toggleTheme] = useTheme();
  const showFloat = useScrolledPast(700);
  useReveal(root);

  return (
    <div className={theme === "dark" ? "lp dark" : "lp"} ref={root}>
      <Hero onToggleTheme={toggleTheme} />
      <main>
        <Ribbons />
        <Story />
        <Features />
        <HowItWorks />
        <Promises />
        <Apps />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <a
        className={showFloat ? "btn btn-accent btn-sm float-cta show" : "btn btn-accent btn-sm float-cta"}
        href={APP_URL}
        tabIndex={showFloat ? 0 : -1}
      >
        <UserPlus /> Get started free
      </a>
      <ChatLauncher />
    </div>
  );
}
