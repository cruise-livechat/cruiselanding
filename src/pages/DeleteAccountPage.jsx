import { useState } from "react";
import { ArrowUpRight, CalendarClock, Check, Mail, ShieldCheck } from "lucide-react";
import LegalLayout from "./LegalLayout.jsx";
import { SUPPORT_EMAIL } from "../components/site.js";

const NOTES = [
  {
    icon: CalendarClock,
    title: "Deletion timeline",
    text: "After a supervisor approves your request, your account will be deleted within 30 days.",
  },
  {
    icon: ShieldCheck,
    title: "We may verify it’s you",
    text: "We may contact you if we need to verify your request before anything is deleted.",
  },
];

export default function DeleteAccountPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <LegalLayout
      eyebrow="ACCOUNT SUPPORT"
      title="Request account"
      accent="deletion."
    >
      <p className="info-lede delete-lede reveal">
        Use this form to request deletion of your Cruise Chat account. We’ll
        review your request and contact you at the account email.
      </p>
      <div className="delete-grid">
        <div className="delete-main reveal">
          {submitted ? (
            <div className="delete-done" role="status">
              <span className="delete-done-icon">
                <Check size={22} />
              </span>
              <b>Request prepared</b>
              <p>
                Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{" "}
                to submit your request securely.
              </p>
            </div>
          ) : (
            <form
              className="delete-card"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="section-label">YOUR DETAILS</div>
              <div className="delete-row">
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
                  Company name
                  <input
                    required
                    type="text"
                    autoComplete="organization"
                    placeholder="Company name"
                  />
                </label>
              </div>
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
                Reason for leaving
                <textarea
                  required
                  rows="4"
                  placeholder="Tell us why you’re requesting deletion"
                />
              </label>
              <p className="delete-hint">
                This page does not transmit credentials. For security, submit
                deletion requests by contacting support until a secure request
                service is connected.
              </p>
              <button className="button" type="submit">
                Review deletion request <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </div>
        <aside className="delete-notes">
          {NOTES.map((n, i) => (
            <div className="delete-note reveal" key={n.title}>
              <span className="legal-num">0{i + 1}</span>
              <n.icon size={20} />
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </div>
          ))}
          <div className="delete-note reveal">
            <span className="legal-num">03</span>
            <Mail size={20} />
            <h3>Prefer email?</h3>
            <p>
              Write to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{" "}
              from your account email.
            </p>
          </div>
        </aside>
      </div>
    </LegalLayout>
  );
}
