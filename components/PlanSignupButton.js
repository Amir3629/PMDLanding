'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { PHONE_NUMBERS } from '@/data/contact';

const TEXT = {
  en: {
    eyebrow: 'Plan activation request',
    title: (plan) => `Start with ${plan}`,
    intro: 'Tell us where to set up your restaurant. Our team confirms your plan and sends access details within one business day.',
    planLabel: 'Selected plan',
    name: 'Full name',
    email: 'Work email',
    phone: 'Phone',
    company: 'Restaurant name',
    country: 'Country',
    locations: 'Number of locations',
    pos: 'Current POS / cash register',
    message: 'Anything we should know? (optional)',
    messagePlaceholder: 'Service model, tables, current systems, preferred start date…',
    countries: ['Germany', 'Turkey', 'Other'],
    submit: 'Send request',
    submitting: 'Sending…',
    close: 'Close',
    successTitle: 'Request received',
    successBody: 'We saved your request. Our team will contact you within one business day to activate your plan and start onboarding.',
    reference: 'Reference',
    nextTitle: 'What happens next',
    nextSteps: [
      'We confirm your plan and restaurant details',
      'You receive onboarding and access instructions',
      'We help you configure your first workflows'
    ],
    done: 'Done',
    callLabel: 'Prefer to talk?',
    error: 'Something went wrong. Please try again or call us.'
  },
  de: {
    eyebrow: 'Paket-Aktivierungsanfrage',
    title: (plan) => `Mit ${plan} starten`,
    intro: 'Nennen Sie uns Ihren Restaurantstandort. Unser Team bestätigt Ihren Tarif und sendet die Zugangsdaten innerhalb eines Werktags.',
    planLabel: 'Ausgewähltes Paket',
    name: 'Vollständiger Name',
    email: 'Geschäftliche E-Mail',
    phone: 'Telefon',
    company: 'Restaurantname',
    country: 'Land',
    locations: 'Anzahl der Standorte',
    pos: 'Aktuelles Kassensystem',
    message: 'Gibt es etwas, das wir wissen sollten? (optional)',
    messagePlaceholder: 'Servicemodell, Tische, vorhandene Systeme, gewünschter Starttermin …',
    countries: ['Deutschland', 'Türkei', 'Andere'],
    submit: 'Anfrage senden',
    submitting: 'Wird gesendet…',
    close: 'Schließen',
    successTitle: 'Anfrage erhalten',
    successBody: 'Ihre Anfrage wurde gespeichert. Unser Team meldet sich innerhalb eines Werktags, um Ihr Paket zu aktivieren und das Onboarding zu starten.',
    reference: 'Referenz',
    nextTitle: 'So geht es weiter',
    nextSteps: [
      'Wir bestätigen Paket und Restaurantdaten',
      'Sie erhalten Onboarding- und Zugangsinformationen',
      'Wir richten Ihre ersten Abläufe mit Ihnen ein'
    ],
    done: 'Fertig',
    callLabel: 'Lieber persönlich sprechen?',
    error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder rufen Sie uns an.'
  },
  tr: {
    eyebrow: 'Paket etkinleştirme talebi',
    title: (plan) => `${plan} ile başlayın`,
    intro: 'Restoranınızı nerede kuracağınızı bize söyleyin. Ekibimiz paketinizi onaylar ve bir iş günü içinde erişim bilgilerini gönderir.',
    planLabel: 'Seçilen paket',
    name: 'Ad soyad',
    email: 'İş e-postası',
    phone: 'Telefon',
    company: 'Restoran adı',
    country: 'Ülke',
    locations: 'Şube sayısı',
    pos: 'Mevcut POS / yazar kasa',
    message: 'Bilmemiz gereken başka bir şey var mı? (isteğe bağlı)',
    messagePlaceholder: 'Servis modeli, masa sayısı, mevcut sistemler, tercih edilen başlangıç tarihi…',
    countries: ['Almanya', 'Türkiye', 'Diğer'],
    submit: 'Talebi gönder',
    submitting: 'Gönderiliyor…',
    close: 'Kapat',
    successTitle: 'Talebiniz alındı',
    successBody: 'Talebiniz kaydedildi. Ekibimiz paketinizi etkinleştirmek ve kurulum sürecini başlatmak için bir iş günü içinde sizinle iletişime geçecek.',
    reference: 'Referans',
    nextTitle: 'Sonraki adımlar',
    nextSteps: [
      'Paketinizi ve restoran bilgilerinizi onaylıyoruz',
      'Kurulum ve erişim talimatlarını alırsınız',
      'İlk iş akışlarınızı birlikte yapılandırıyoruz'
    ],
    done: 'Tamam',
    callLabel: 'Konuşmayı mı tercih ediyorsunuz?',
    error: 'Bir şeyler ters gitti. Lütfen tekrar deneyin veya bizi arayın.'
  },
  ar: {
    eyebrow: 'طلب تفعيل الخطة',
    title: (plan) => `ابدأ بخطة ${plan}`,
    intro: 'أخبرنا بمكان مطعمك. سيؤكد فريقنا خطتك ويرسل بيانات الوصول خلال يوم عمل واحد.',
    planLabel: 'الخطة المختارة',
    name: 'الاسم الكامل',
    email: 'البريد الإلكتروني للعمل',
    phone: 'الهاتف',
    company: 'اسم المطعم',
    country: 'الدولة',
    locations: 'عدد الفروع',
    pos: 'نظام نقاط البيع الحالي',
    message: 'هل هناك ما يجب أن نعرفه؟ (اختياري)',
    messagePlaceholder: 'نموذج الخدمة، عدد الطاولات، الأنظمة الحالية، تاريخ البدء المفضل…',
    countries: ['ألمانيا', 'تركيا', 'أخرى'],
    submit: 'إرسال الطلب',
    submitting: 'جارٍ الإرسال…',
    close: 'إغلاق',
    successTitle: 'تم استلام الطلب',
    successBody: 'تم حفظ طلبك. سيتواصل معك فريقنا خلال يوم عمل واحد لتفعيل خطتك وبدء التهيئة.',
    reference: 'المرجع',
    nextTitle: 'الخطوات التالية',
    nextSteps: [
      'نؤكد خطتك وبيانات مطعمك',
      'ستتلقى تعليمات التهيئة والوصول',
      'نساعدك في إعداد أولى مسارات العمل'
    ],
    done: 'تم',
    callLabel: 'تفضل التحدث مباشرة؟',
    error: 'حدث خطأ. يرجى المحاولة مرة أخرى أو الاتصال بنا.'
  }
};

export default function PlanSignupButton({ plan, locale = 'en', perMonth = '/ month' }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');
  const t = TEXT[locale] || TEXT.en;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function closeModal() {
    setOpen(false);
    if (status === 'success') {
      setStatus('idle');
      setReference('');
    }
  }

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
          type: 'plan',
          plan: plan.name,
          planId: plan.id || '',
          price: plan.price,
          currency: locale === 'tr' ? 'TRY' : 'EUR',
          cycle: 'monthly',
          locale,
          page: `/${locale === 'en' ? '' : `${locale}/`}pricing`,
          source: `pricing_${plan.id || plan.name}`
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
    <>
      <button
        type="button"
        className="button pmdPlanCta"
        onClick={() => {
          setStatus('idle');
          setOpen(true);
        }}
      >
        {t.submit === 'Send request' ? 'Get started' : locale === 'de' ? 'Jetzt starten' : locale === 'tr' ? 'Hemen başla' : 'ابدأ الآن'}
        <Icon name="arrow" size={16} />
      </button>

      {open ? (
        <div
          className="pmdLeadOverlay"
          role="dialog"
          aria-modal="true"
          aria-label={t.eyebrow}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
        >
          <div className="pmdLeadModal">
            <div className="pmdLeadHead">
              <div>
                <span>{t.eyebrow}</span>
                <h3>{t.title(plan.name)}</h3>
              </div>
              <button type="button" className="pmdLeadClose" aria-label={t.close} onClick={closeModal}>×</button>
            </div>

            {status === 'success' ? (
              <div className="pmdLeadSuccess">
                <span className="pmdLeadSuccessIcon"><Icon name="check" size={26} /></span>
                <h4>{t.successTitle}</h4>
                <p>{t.successBody}</p>
                <div className="pmdLeadRef">
                  <span>{t.reference}</span>
                  <strong>{reference}</strong>
                </div>
                <div className="pmdLeadPlanBox">
                  <span>{t.planLabel}</span>
                  <strong>{plan.name} · {plan.price} {perMonth}</strong>
                </div>
                <div className="pmdLeadNext">
                  <span>{t.nextTitle}</span>
                  <ol>
                    {t.nextSteps.map((step) => <li key={step}>{step}</li>)}
                  </ol>
                </div>
                <div className="pmdLeadPhones">
                  <span>{t.callLabel}</span>
                  <div>
                    {PHONE_NUMBERS.map((phone) => (
                      <a href={phone.href} key={phone.href}>{phone.display}</a>
                    ))}
                  </div>
                </div>
                <button type="button" className="button pmdLeadDone" onClick={closeModal}>{t.done}</button>
              </div>
            ) : (
              <form className="pmdLeadForm" onSubmit={handleSubmit}>
                <p className="pmdLeadIntro">{t.intro}</p>

                <div className="pmdLeadPlanBox">
                  <span>{t.planLabel}</span>
                  <strong>{plan.name} · {plan.price} {perMonth}</strong>
                  <p>{plan.summary}</p>
                </div>

                <div className="pmdLeadGrid">
                  <label>{t.name}<input required name="name" autoComplete="name" /></label>
                  <label>{t.email}<input required type="email" name="email" autoComplete="email" /></label>
                </div>
                <div className="pmdLeadGrid">
                  <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
                  <label>{t.company}<input required name="company" autoComplete="organization" /></label>
                </div>
                <div className="pmdLeadGrid">
                  <label>{t.country}
                    <select name="country" defaultValue={t.countries[0]}>
                      {t.countries.map((country) => <option key={country}>{country}</option>)}
                    </select>
                  </label>
                  <label>{t.locations}<input name="locations" type="number" min="1" max="500" defaultValue="1" /></label>
                </div>
                <label>{t.pos}<input name="pos" placeholder="Optional" /></label>
                <label>{t.message}<textarea name="message" rows="3" placeholder={t.messagePlaceholder} /></label>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />

                {status === 'error' ? <p className="pmdLeadError" role="alert">{t.error}</p> : null}

                <button type="submit" className="button pmdLeadSubmit" disabled={status === 'sending'}>
                  {status === 'sending' ? t.submitting : t.submit}
                  <Icon name="arrow" size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
