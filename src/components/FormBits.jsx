import { CONTACT_EMAIL, HONEYPOT_FIELD } from '../data/formConfig';

/**
 * Decoy field. Off-screen and skipped by keyboard, so people never meet
 * it; bots that fill every input give themselves away.
 */
export function HoneyPot() {
  return (
    <div className="hp-field" aria-hidden="true">
      <label htmlFor="hp-company">Company</label>
      <input id="hp-company" name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

/**
 * Shown when a submission fails. Always offers the email address as a
 * way through, so a failure here doesn't cost the enquiry.
 */
export function FormError({ message }) {
  if (!message) return null;
  return (
    <p className="form-error" role="alert">
      {message} You can also email us directly at{' '}
      <a href={'mailto:' + CONTACT_EMAIL}>{CONTACT_EMAIL}</a>.
    </p>
  );
}
