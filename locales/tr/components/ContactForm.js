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
          locale: 'tr',
          page: '/tr/contact',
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
      <div className="formRow"><label>Ad<input required name="firstName" /></label><label>Soyad<input required name="lastName" /></label></div>
      <label>İş e-postası<input required type="email" name="email" /></label>
      <label>Restoran / işletme<input required name="company" /></label>
      <div className="formRow"><label>İşletme yapısı<select name="type" defaultValue=""><option value="" disabled>Bir seçenek belirleyin</option><option>Tam servis restoran</option><option>Rahat ve günlük servis restoranı</option><option>Yüksek hacimli restoran</option><option>Büyük / çok alanlı işletme</option><option>Diğer restoran yapısı</option></select></label><label>Mevcut POS sistemi<input name="pos" placeholder="İsteğe bağlı" /></label></div>
      <label>PayMyDine'ın hangi alanlarını incelemek istersiniz?<textarea name="message" rows="5" placeholder="Operasyon, takım çalışma alanları, rezervasyonlar, müşteri siparişi, mutfak, ödemeler, Yapay Zeka, analiz ve içgörüler, entegrasyonlar..." /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Gönderiliyor…' : 'Tanıtım talebi oluştur'}</button>
      {status === 'success' && (
        <div className="formSuccess" role="status">
          <strong>Teşekkürler — tanıtım talebiniz alındı.</strong>{' '}
          Ekibimiz bir iş günü içinde sizinle iletişime geçecek.
          {reference ? <span> Referans: <b>{reference}</b></span> : null}
        </div>
      )}
      {status === 'error' && <p className="formError" role="alert">Bir şeyler ters gitti. Lütfen tekrar deneyin veya bizi arayın.</p>}
    </form>
  );
}
