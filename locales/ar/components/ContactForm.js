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
          locale: 'ar',
          page: '/ar/contact',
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
      <div className="formRow"><label>الاسم الأول<input required name="firstName" /></label><label>اسم العائلة<input required name="lastName" /></label></div>
      <label>البريد الإلكتروني للعمل<input required type="email" name="email" /></label>
      <label>المطعم / الشركة<input required name="company" /></label>
      <div className="formRow"><label>نوع إعداد المطعم<select name="type" defaultValue=""><option value="" disabled>اختر خيارًا</option><option>مطعم بخدمة كاملة</option><option>مطعم غير رسمي</option><option>مطعم ذو حجم خدمة مرتفع</option><option>منشأة كبيرة / متعددة المناطق</option><option>إعداد مطعم آخر</option></select></label><label>نظام POS الحالي<input name="pos" placeholder="اختياري" /></label></div>
      <label>ما مجالات PayMyDine التي ترغب في استكشافها؟<textarea name="message" rows="5" placeholder="العمليات، ومساحات عمل الفرق، والحجوزات، وطلبات الضيوف، والمطبخ، والمدفوعات، والذكاء الاصطناعي، والرؤى، والتكاملات..." /></label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      <button className="button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'جارٍ الإرسال…' : 'احجز عرضي التوضيحي'}</button>
      {status === 'success' && (
        <div className="formSuccess" role="status">
          <strong>شكرًا — تم استلام طلب العرض التوضيحي.</strong>{' '}
          سيتواصل معك فريقنا خلال يوم عمل واحد.
          {reference ? <span> المرجع: <b>{reference}</b></span> : null}
        </div>
      )}
      {status === 'error' && <p className="formError" role="alert">حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا.</p>}
    </form>
  );
}
