// ── Site configuration ───────────────────────────────────────────────────────
// Fill these in to make the contact / enquiry forms deliver and to wire up the
// social links. Everything works without a backend.

// Where form submissions (Consign, Sourcing, Consultation) are sent.
// FormSubmit (https://formsubmit.co) emails each one to the address in the URL.
// The address has to be activated once, from the email FormSubmit sends to it.
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/contact@bougieedition.com';

// Fallback: if delivery fails, submitting opens the visitor's email app
// pre-filled to this address.
export const CONTACT_EMAIL = 'contact@bougieedition.com';

// Footer social links. Leave blank to point the link at the contact page instead
// of a dead "#".
export const INSTAGRAM_URL = '';
export const WHATSAPP_URL = '';
