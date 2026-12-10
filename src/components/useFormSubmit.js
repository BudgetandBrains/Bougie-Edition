import { useState } from 'react';
import { sendEnquiry } from '../data/formConfig';

/**
 * Submit state for the enquiry forms.
 *
 * Success is only ever set after FormSubmit confirms delivery — the
 * forms used to show their thank-you note on submit regardless, which
 * meant a failed enquiry looked exactly like a received one.
 *
 * @param {string} subject - subject line for the email we receive
 */
export default function useFormSubmit(subject) {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');

  async function handleSubmit(e, ready) {
    e.preventDefault();
    if (!ready || status === 'sending') return;

    setStatus('sending');
    setError('');
    try {
      await sendEnquiry(e.target, subject);
      setStatus('success');
    } catch (err) {
      setError(err && err.message === 'network'
        ? "We couldn't reach our server — please check your connection and try again."
        : 'Something went wrong on our end.');
      setStatus('error');
    }
  }

  return { status, error, handleSubmit };
}
