import { useState } from "react";
import LegalLayout from "./LegalLayout.jsx";

export default function DeleteAccountPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <LegalLayout eyebrow="ACCOUNT SUPPORT" title="Request account deletion">
      <p className="info-lede">
        Use this form to request deletion of your Cruise Chat account. We’ll
        review your request and contact you at the account email.
      </p>
      <div className="approval-note">
        <b>Deletion timeline</b>
        <p>
          After a supervisor approves your request, your account will be deleted
          within 30 days. We may contact you if we need to verify your request.
        </p>
      </div>
      {submitted ? (
        <div className="form-notice">
          <b>Request prepared</b>
          <p>
            This page is not connected to a request service yet, so your
            information was not sent or saved. Contact{" "}
            <a href="mailto:support@cruisechat.com">support@cruisechat.com</a>{" "}
            to submit your request securely.
          </p>
        </div>
      ) : (
        <form
          className="delete-form"
          onSubmit={(event) => {
            event.preventDefault();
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
            Review deletion request
          </button>
        </form>
      )}
    </LegalLayout>
  );
}
