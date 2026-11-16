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
  if (path === "/terms" || path === "/privacy" || path === "/delete-account") {
    return <InfoPage path={path} />;
  }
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
function InfoPage({ path }) {
  const [submitted, setSubmitted] = useState(false);
  const isDelete = path === "/delete-account";
  const isPrivacy = path === "/privacy";
  const title = isDelete
    ? "Request account deletion"
    : isPrivacy
      ? "Privacy policy"
      : "Terms of service";
  return (
    <main className="site dark info-site">
      <nav className="nav wrap">
        <a className="brand" href="/">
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
        <div className="section-label">
          CRUISE CHAT / {isDelete ? "ACCOUNT SUPPORT" : "LEGAL"}
        </div>
        <h1>{title}</h1>
        {isDelete ? (
          <>
            <p className="info-lede">
              Use this form to ask us to delete your Cruise Chat account. We’ll
              review your request and contact you at the account email.
            </p>
            <div className="approval-note">
              <b>Deletion timeline</b>
              <p>
                After a supervisor approves your request, your account will be
                deleted within 30 days. We may contact you if we need to verify
                your request.
              </p>
            </div>
            {submitted ? (
              <div className="form-notice">
                <b>Request prepared</b>
                <p>
                  This page is not connected to a request service yet, so your
                  information was not sent or saved. Contact{" "}
                  <a href="mailto:support@cruisechat.com">
                    support@cruisechat.com
                  </a>{" "}
                  to submit your request securely.
                </p>
              </div>
            ) : (
              <form
                className="delete-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                <label>
                  Account email
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>
                <label>
                  Account password
                  <input
                    required
                    type="password"
                    autoComplete="current-password"
                    placeholder="Your current password"
                  />
                </label>
                <label>
                  Company name
                  <input
                    required
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name"
                  />
                </label>
                <label>
                  Reason for leaving
                  <textarea
                    required
                    rows="4"
                    placeholder="Tell us why you’re requesting deletion"
                  />
                </label>
                <p className="form-hint">
                  This page does not transmit credentials. For security, submit
                  deletion requests by contacting support until a secure request
                  service is connected.
                </p>
                <button className="button" type="submit">
                  Review deletion request <ArrowUpRight size={15} />
                </button>
              </form>
            )}
          </>
        ) : isPrivacy ? (
          <>
            <p className="info-lede">
              This policy describes how Cruise Chat collects, uses, stores, and
              shares information when you visit our website or use our live chat
              service. It applies to account holders, team members, website
              visitors who chat with a business using Cruise Chat, and people
              who contact our support team.
            </p>
            <h2>Information we collect</h2>
            <p>
              We collect information you provide directly, such as your name,
              email address, company details, account credentials, profile
              information, support requests, and the content of messages you
              send through the service. If you are a visitor chatting with one
              of our customers, your messages and information you choose to
              share may be processed to deliver that conversation.
            </p>
            <p>
              When you use the website or service, we and our service providers
              may automatically receive basic technical and usage information,
              such as device and browser details, log data, approximate network
              information, pages or features used, and timestamps. The service
              may use cookies or similar technologies for essential
              functionality, security, preferences, and usage measurement.
            </p>
            <h2>How we use information</h2>
            <p>
              We use information to create and administer accounts, provide live
              chat and messaging features, route conversations to the right
              team, display conversation history, respond to support requests,
              maintain and improve the service, diagnose errors, prevent fraud
              or abuse, protect users, and comply with legal obligations. We may
              also use service announcements to share important operational or
              security notices.
            </p>
            <h2>Live chat and customer conversations</h2>
            <p>
              Cruise Chat processes conversation content so that messages can be
              delivered, displayed, and managed by the account using the
              service. If you are a visitor chatting with a business, that
              business controls its own use of the conversation and may have a
              separate privacy policy. Please avoid sending passwords, payment
              card details, health information, or other sensitive information
              in chat unless the business specifically provides a secure method
              for it.
            </p>
            <h2>How we share information</h2>
            <p>
              We may share information with service providers that help us host,
              secure, operate, and support Cruise Chat. They are permitted to
              process information for these services under appropriate
              instructions. We may also disclose information when required by
              law, to protect the rights and safety of users or the service, or
              as part of a business transfer such as a merger or acquisition. We
              do not sell personal information.
            </p>
            <h2>Security</h2>
            <p>
              We use reasonable technical and organizational measures designed
              to protect information. No online service or method of
              transmission can be guaranteed completely secure. You are
              responsible for keeping your login credentials confidential and
              for promptly contacting us if you believe an account has been
              accessed without permission.
            </p>
            <h2>Retention and account deletion</h2>
            <p>
              We retain information for as long as reasonably necessary to
              provide the service, maintain business records, resolve disputes,
              enforce agreements, and meet legal obligations. Retention periods
              can differ by information type and account settings. You can
              request account deletion from our{" "}
              <a href="/delete-account">account deletion page</a>. After
              supervisor approval, the account will be deleted within 30 days;
              some information may be retained where required or permitted by
              law.
            </p>
            <h2>Your choices and rights</h2>
            <p>
              Depending on where you live, you may have rights to request access
              to, correction of, deletion of, or a copy of certain personal
              information, or to object to or restrict some processing. You may
              also manage certain account details through the service. Contact
              us to make a privacy request, and we may need to verify your
              identity before responding.
            </p>
            <h2>Children and international use</h2>
            <p>
              Cruise Chat is not directed to children who are not permitted to
              use online services under the laws that apply to them. If you
              believe a child has provided personal information inappropriately,
              contact us. Your information may be processed in countries where
              we or our service providers operate, subject to applicable
              safeguards.
            </p>
            <h2>Changes and contact</h2>
            <p>
              We may update this policy as the service changes. We will post the
              revised version here and update the date below. For privacy
              questions or requests, email{" "}
              <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>
              .
            </p>
          </>
        ) : (
          <>
            <p className="info-lede">
              These Terms of Service govern your access to and use of Cruise
              Chat, including our website, live chat tools, messaging features,
              and related services. By creating an account or using Cruise Chat,
              you agree to these terms. If you use the service on behalf of a
              company, you confirm that you have authority to accept them for
              that company.
            </p>
            <h2>Your account</h2>
            <p>
              You must provide accurate account information and keep it
              reasonably up to date. You are responsible for safeguarding your
              sign-in credentials and for activity that occurs through your
              account. Notify us promptly at{" "}
              <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>{" "}
              if you suspect unauthorized access. We may ask you to verify
              account ownership before making account changes or responding to
              support requests.
            </p>
            <h2>Using the live chat service</h2>
            <p>
              Cruise Chat helps businesses communicate with website visitors and
              manage conversations. Account owners are responsible for
              configuring the service, assigning access to team members, setting
              appropriate permissions, and ensuring their use of conversation
              information complies with applicable law and their own notices and
              commitments to visitors. Visitors should understand that the
              business they contact controls its own use of the chat
              conversation.
            </p>
            <h2>Acceptable use</h2>
            <p>
              You may not use Cruise Chat to break the law, infringe another
              person?s rights, send spam or unsolicited bulk messages,
              distribute malware, harass or threaten people, impersonate
              someone, attempt to access accounts or systems without
              authorization, interfere with service operation, or bypass
              reasonable security measures. You may not use the service to
              collect sensitive information in a way that violates applicable
              requirements. We may investigate suspected misuse and restrict
              access where reasonably necessary to protect users or the service.
            </p>
            <h2>Your content and conversation data</h2>
            <p>
              You retain rights to content you submit. You grant Cruise Chat a
              limited permission to host, process, transmit, display, and back
              up that content as needed to provide, secure, and support the
              service. You are responsible for having the rights and permissions
              needed to submit content and for the accuracy of information you
              provide. Do not send passwords, payment details, or sensitive
              personal information in chat unless an approved secure feature is
              available.
            </p>
            <h2>Privacy</h2>
            <p>
              Our <a href="/privacy">Privacy Policy</a> explains how we handle
              information. If you use Cruise Chat for your business, you are
              responsible for providing any required privacy notices to your
              visitors and for determining whether you need additional
              agreements or settings for your use of the service.
            </p>
            <h2>Third-party services</h2>
            <p>
              The service may connect to or refer to third-party products,
              websites, or integrations. Those services are operated by their
              own providers and are subject to their terms and privacy policies.
              We are not responsible for third-party services, and their
              availability may change independently of Cruise Chat.
            </p>
            <h2>Availability, changes, and suspension</h2>
            <p>
              We work to keep Cruise Chat reliable, but we do not guarantee
              uninterrupted or error-free availability. We may update, improve,
              suspend, or discontinue features, and may perform maintenance from
              time to time. We may restrict or suspend access if reasonably
              needed to address security risks, legal requirements, nonpayment
              where applicable, or a material breach of these terms.
            </p>
            <h2>Fees and service changes</h2>
            <p>
              If paid plans or features are offered, the applicable price and
              billing terms will be presented before purchase and form part of
              your agreement. Unless required by law or stated at purchase, fees
              already paid are not refundable. We will provide notice of
              material changes to paid plans or terms when required.
            </p>
            <h2>Disclaimer and limits</h2>
            <p>
              To the extent permitted by law, Cruise Chat is provided ?as is?
              and ?as available,? without warranties that cannot be excluded by
              law. We do not guarantee that the service will meet every business
              requirement or that every message will be delivered without delay.
              To the extent permitted by law, Cruise Chat will not be liable for
              indirect, incidental, special, consequential, or punitive losses
              arising from use of the service. Nothing in these terms limits
              liability that cannot legally be limited.
            </p>
            <h2>Term and account deletion</h2>
            <p>
              You may stop using the service at any time. You may request
              account deletion through our{" "}
              <a href="/delete-account">account deletion page</a>. After
              supervisor approval, the account will be deleted within 30 days.
              We may retain limited information where required by law or needed
              for legitimate recordkeeping, security, or dispute resolution.
            </p>
            <h2>Changes to these terms</h2>
            <p>
              We may revise these terms as Cruise Chat evolves. Updated terms
              will be posted on this page with a revised date. If a change
              materially affects users, we will take reasonable steps to provide
              notice. Continued use after updated terms take effect means you
              accept the revised terms, to the extent permitted by law.
            </p>
            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent to{" "}
              <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>
              .
            </p>
          </>
        )}
        <p className="legal-updated">Last updated: November 16, 2026</p>
      </article>
      <footer className="footer wrap">
        <a className="brand" href="/">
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
export default App;
