'use client';

import { useState } from 'react';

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
          locale: 'de',
          page: '/de/contact',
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
      <div className="formRow"><label>Vorname<input required name="firstName" /></label><label>Nachname<input required name="lastName" /></label></div>
      <label>Geschäftliche E-Mail<input required type="email" name="email" /></label>
      <label>Restaurant / Unternehmen<input required name="company" /></label>
      <div className="formRow"><label>Restaurantkonfiguration<select name="type" defaultValue=""><option value="" disabled>Bitte auswählen</option><option>Restaurant mit Bedienung</option><option>Casual-Dining-Restaurant</option><option>Restaurant mit hohem Gästeaufkommen</option><option>Großer / mehrzoniger Betrieb</option><option>Andere Restaurantkonfiguration</option></select></label><label>Aktuelles Kassensystem<input name="pos" placeholder="Optional" /></label></div>
      <label>Welche PayMyDine-Bereiche möchten Sie kennenlernen?<textarea name="message" rows="5" placeholder="Betrieb, Team-Arbeitsbereiche, Reservierungen, Gästebestellung, Küche, Zahlungen, KI, Analysen, Integrationen ..." /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Wird gesendet…' : 'Demo anfragen'}</button>
      {status === 'success' && (
        <div className="formSuccess" role="status">
          <strong>Vielen Dank — Ihre Demo-Anfrage ist eingegangen.</strong>{' '}
          Unser Team meldet sich innerhalb eines Werktags bei Ihnen.
          {reference ? <span> Referenz: <b>{reference}</b></span> : null}
        </div>
      )}
      {status === 'error' && <p className="formError" role="alert">Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder rufen Sie uns an.</p>}
    </form>
  );
}
