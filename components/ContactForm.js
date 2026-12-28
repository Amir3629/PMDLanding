'use client';

import { useState } from 'react';

const TEXT = {
  sending: 'Sending…',
  success: 'Thanks — your demo request was received.',
  successBody: 'Our team will contact you within one business day.',
  reference: 'Reference',
  error: 'Something went wrong. Please try again or call us.'
};

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus('sending');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          type: 'demo',
          locale: 'en',
          page: '/contact',
          source: 'contact_page'
        })
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error('request_failed');
      setReference(result.id || '');
      setStatus('success');
      form.reset();
    } catch (error) {
      setStatus('error');
    }
  }

  return (
    <form className="contactForm" onSubmit={handleSubmit}>
      <div className="formRow"><label>First name<input required name="firstName" /></label><label>Last name<input required name="lastName" /></label></div>
      <label>Work email<input required type="email" name="email" /></label>
      <label>Restaurant / company<input required name="company" /></label>
      <div className="formRow"><label>Restaurant setup<select name="type" defaultValue=""><option value="" disabled>Select one</option><option>Full-service restaurant</option><option>Casual dining</option><option>High-volume dining</option><option>Large / multi-zone venue</option><option>Other restaurant setup</option></select></label><label>Current POS<input name="pos" placeholder="Optional" /></label></div>
      <label>Which PayMyDine areas would you like to explore?<textarea name="message" rows="5" placeholder="Operations, team workspaces, reservations, guest ordering, kitchen, payments, AI, insights, integrations..." /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? TEXT.sending : 'Book My Demo'}</button>
      {status === 'success' && (
        <div className="formSuccess" role="status">
          <strong>{TEXT.success}</strong>{' '}
          {TEXT.successBody}
          {reference ? <span> {TEXT.reference}: <b>{reference}</b></span> : null}
        </div>
      )}
      {status === 'error' && <p className="formError" role="alert">{TEXT.error}</p>}
    </form>
  );
}
