import { useState } from "react";
import { CalendarClock, Check, Mail, ShieldCheck } from "lucide-react";
import LegalLayout from "./LegalLayout.jsx";
import { SUPPORT_EMAIL } from "../landing/site.js";

export default function DeleteAccountPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <LegalLayout
      eyebrow="Account support"
      title="Request account deletion"
      intro="Ask us to delete your Cruise Chat account. We’ll review your request and contact you at the account email."
      toc={false}
    >
      <div className="del-grid">
        <div className="del-main">
          {submitted ? (
            <div className="notice ok" role="status">
              <span className="ico">
                <Check />
              </span>
              <div>
                <b>Request prepared</b>
                <p>
                  Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>{" "}
                  to submit your request securely.
                </p>
              </div>
            </div>
          ) : (
            <form
              className="del-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <h2>Your details</h2>
              <div className="field-row">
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
              <p className="form-hint">
                This page does not transmit credentials. For security, submit
                deletion requests by contacting support until a secure request
                service is connected.
              </p>
              <button className="btn btn-accent" type="submit">
                Review deletion request
              </button>
            </form>
          )}
        </div>

        <aside className="del-side">
          <div className="side-card">
            <span className="ico" style={{ "--fg": "var(--t-orange)" }}>
              <CalendarClock />
            </span>
            <h3>Deletion timeline</h3>
            <p>
              After a supervisor approves your request, your account will be
              deleted within 30 days.
            </p>
          </div>
          <div className="side-card">
            <span className="ico" style={{ "--fg": "var(--t-blue)" }}>
              <ShieldCheck />
            </span>
            <h3>We may verify it’s you</h3>
            <p>
              We may contact you if we need to confirm the request before
              deleting anything.
            </p>
          </div>
          <div className="side-card">
            <span className="ico" style={{ "--fg": "var(--t-green)" }}>
              <Mail />
            </span>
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
