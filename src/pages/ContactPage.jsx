import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import "../App.css";
import { SiteFooter, SiteNav } from "../components/SiteChrome.jsx";
import { SUPPORT_EMAIL, useStoredTheme } from "../components/site.js";

const HOME_LINKS = [
  ["/#why", "Why Cruise"],
  ["/#features", "What you can do"],
  ["/#onboarding-title", "Getting started"],
];

export default function ContactPage() {
  const [dark, toggleTheme] = useStoredTheme();

  const prepareEmail = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Cruise Chat website enquiry: ${form.get("topic")}`;
    const body = [
      `Name: ${form.get("name")}`,
      `Email: ${form.get("email")}`,
      `Topic: ${form.get("topic")}`,
      "",
      form.get("message"),
    ].join("\n");
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className={dark ? "site dark contact-page" : "site contact-page"}>
      <SiteNav links={HOME_LINKS} dark={dark} onToggleTheme={toggleTheme} />
      <section className="contact-hero wrap">
        <div className="contact-copy">
          <div className="eyebrow">
            <i /> WE’RE ALL EARS
          </div>
          <h1>
            Let’s talk about
            <br />
            <em>better conversations.</em>
          </h1>
          <p>
            Have a question, need a hand, or want to see if Cruise is right for
            your team? Send us a note. We’d love to hear from you.
          </p>
          <div className="contact-email">
            <span className="contact-icon">
              <Mail size={19} />
            </span>
            <span>
              <small>Prefer email?</small>
              <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            </span>
            <ArrowUpRight size={16} />
          </div>
          <div className="contact-note">
            <MessageCircle size={17} />
            <span>Real people. Thoughtful replies.</span>
          </div>
        </div>

        <div className="contact-form-card">
          <div className="contact-form-heading">
            <span className="contact-form-index">A GOOD PLACE TO START</span>
            <h2>Send us a message</h2>
            <p>Tell us a little about what you need.</p>
          </div>
          <form onSubmit={prepareEmail}>
            <div className="contact-field-row">
              <label>
                Your name
                <input autoComplete="name" name="name" required />
              </label>
              <label>
                Email address
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                />
              </label>
            </div>
            <label>
              What can we help with?
              <select name="topic" defaultValue="" required>
                <option value="" disabled>
                  Choose a topic
                </option>
                <option>Product question</option>
                <option>Technical support</option>
                <option>Partnership</option>
                <option>Something else</option>
              </select>
            </label>
            <label>
              Your message
              <textarea
                name="message"
                rows="5"
                placeholder="A few details will help us point you in the right direction."
                required
              />
            </label>
            <button className="button contact-submit" type="submit">
              Continue to email <Send size={15} />
            </button>
            <p className="contact-form-note">
              This opens your email app with your message ready to send to{" "}
              {SUPPORT_EMAIL}.
            </p>
          </form>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
