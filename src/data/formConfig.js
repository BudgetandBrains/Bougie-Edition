/* ============================================================
   BOUGIE EDITION — enquiry forms
   The consultation, consignment and sourcing forms all post here.
   FormSubmit routes by address, so changing CONTACT_EMAIL is the
   only edit needed to send enquiries somewhere else.

   NOTE: FormSubmit requires a one-time activation. The first
   submission from a new address triggers a confirmation email to
   CONTACT_EMAIL; until that link is clicked, submissions are not
   delivered. Send one test enquiry after deploying and confirm it.
   ============================================================ */

export const CONTACT_EMAIL = 'contact@bougieedition.com';

// The /ajax/ endpoint answers with JSON and allows cross-origin calls,
// so the visitor stays on the page instead of being redirected to a
// FormSubmit "thank you" screen.
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + CONTACT_EMAIL;

// Name of the honeypot field. Left empty by people, filled by bots that
// complete every input they find.
export const HONEYPOT_FIELD = '_honey';

/**
 * Post a form's fields to FormSubmit.
 *
 * Resolves on delivery, throws otherwise — the caller decides what the
 * page shows, and must never report success on a throw: an enquiry that
 * silently fails is a lost customer.
 *
 * @param {HTMLFormElement} formEl - the submitted form
 * @param {string} subject - subject line of the email we receive
 */
export async function sendEnquiry(formEl, subject) {
  const entries = new FormData(formEl);

  // A filled honeypot means a bot. Resolve without sending, so it gets
  // the same screen a person does and learns nothing from the response.
  if ((entries.get(HONEYPOT_FIELD) || '').toString().trim()) {
    return { skipped: true };
  }

  const payload = {};
  entries.forEach((value, key) => {
    if (key === HONEYPOT_FIELD) return;
    payload[key] = value;
  });

  payload._subject = subject;
  // We gate on our own Captcha component, so FormSubmit's extra
  // challenge would only add a second hurdle.
  payload._captcha = 'false';
  payload._template = 'table';
  // Lets the team reply straight to the enquirer from their inbox.
  if (payload.email) payload._replyto = payload.email;

  let res;
  try {
    res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
  } catch {
    // Offline, DNS, CORS — never reached the service.
    throw new Error('network');
  }

  const body = await res.json().catch(() => null);

  // FormSubmit reports failure in the body as well as by status, and
  // sends `success` as the string "false" rather than a boolean.
  const ok = res.ok && body && String(body.success) === 'true';
  if (!ok) {
    throw new Error((body && body.message) || 'Submission failed (' + res.status + ')');
  }
  return body;
}
