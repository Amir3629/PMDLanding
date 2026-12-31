'use client';

import { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icons';
import { SHOP_DEVICES, SHOP_ADDONS, SHOP_OPTIONS, SOFTWARE_PLANS } from '@/data/deviceShop';

const TEXT = {
  en: {
    eyebrow: 'PayMyDine Hardware Configurator',
    title: 'Build your restaurant device setup.',
    intro: 'Select devices, add-ons and options. Send your configuration and our team will confirm pricing, availability and delivery.',
    previewTitle: 'Your selection',
    previewEmpty: 'Select a device to preview it here.',
    add: 'Add',
    addDevice: 'Add device',
    qty: 'Quantity',
    priceOnRequest: 'Price on request',
    free: 'Free',
    perMonth: '/ month',
    stepDevices: 'Devices',
    stepDevicesTitle: 'Which devices do you need?',
    stepDevicesIntro: 'Pick one, two or more. Select a device to preview it on the left.',
    stepAddons: 'Add-ons',
    stepAddonsTitle: 'Round out your system.',
    stepAddonsIntro: 'Add services and optional extras. You can change everything later.',
    softwarePlan: 'Software plan',
    stepOptions: 'Options',
    stepOptionsTitle: 'Add more power to your setup.',
    stepOptionsIntro: 'Optional PayMyDine modules. Add them to any plan — upgrade or cancel later.',
    stepPayment: 'Payment',
    stepPaymentTitle: 'How would you like to pay?',
    stepPaymentIntro: 'Choose the commercial model that suits your restaurant.',
    oneTime: 'One-time',
    oneTimeDesc: 'Own your hardware outright. Best value.',
    installments: 'Instalments',
    installmentsDesc: 'Spread the investment monthly — request a payment plan.',
    stepInstall: 'Installation',
    stepInstallTitle: 'How should we install it?',
    stepInstallIntro: 'Set up the devices yourself or let our team handle it.',
    selfInstall: 'Install it yourself',
    selfInstallDesc: 'Plug & play with our setup guides.',
    proInstall: 'Professional installation',
    proInstallDesc: 'Our team installs and configures your devices.',
    stepForm: 'Request',
    stepFormTitle: 'Ready to get started?',
    stepFormIntro: 'Send your configuration. We confirm pricing, availability and delivery within one business day.',
    summaryTitle: 'Your configuration',
    summaryDevices: 'Devices',
    summaryAddons: 'Add-ons & services',
    summaryOptions: 'Options',
    summaryPayment: 'Payment',
    summaryInstall: 'Installation',
    summarySoftware: 'Software plan',
    summaryEmpty: 'No devices selected yet.',
    summaryTotal: 'Estimated one-time total',
    summarySoftwareTotal: 'Estimated monthly total',
    summaryPriceNote: 'Estimated prices. Final quote, taxes and delivery are confirmed by our team.',
    name: 'Full name',
    email: 'Work email',
    phone: 'Phone',
    company: 'Restaurant name',
    country: 'Country',
    city: 'City',
    message: 'Anything we should know? (optional)',
    messagePlaceholder: 'Tables, locations, current POS, preferred start date…',
    submit: 'Send configuration request',
    submitting: 'Sending…',
    successTitle: 'Configuration request received',
    successBody: 'We saved your setup. Our team will send your personalised quote within one business day.',
    reference: 'Reference',
    done: 'Done',
    error: 'Something went wrong. Please try again or call us.',
    faqTitle: 'Frequently asked questions',
    faqs: [
      ['What happens after I send the request?', 'Our team reviews your configuration, confirms prices and availability, and contacts you within one business day.'],
      ['Can I change devices or quantities later?', 'Yes. The configuration is a starting point; we can adjust devices, add-ons and quantities before your order is confirmed.'],
      ['Do I need a software plan with the devices?', 'You can request hardware only or add a software plan. We help you choose what fits your restaurant.'],
      ['Do you deliver and install the devices?', 'Yes. Choose self-installation with our guides or professional installation by our team.']
    ]
  },
  de: {
    eyebrow: 'PayMyDine Hardware-Konfigurator',
    title: 'Stellen Sie Ihr Restaurantgeräte-Setup zusammen.',
    intro: 'Wählen Sie Geräte, Add-ons und Optionen. Senden Sie Ihre Konfiguration und unser Team bestätigt Preise, Verfügbarkeit und Lieferung.',
    previewTitle: 'Ihre Auswahl',
    previewEmpty: 'Wählen Sie ein Gerät aus, um es hier anzuzeigen.',
    add: 'Hinzufügen',
    addDevice: 'Gerät hinzufügen',
    qty: 'Menge',
    priceOnRequest: 'Preis auf Anfrage',
    free: 'Kostenlos',
    perMonth: '/ Monat',
    stepDevices: 'Geräte',
    stepDevicesTitle: 'Welche Geräte benötigen Sie?',
    stepDevicesIntro: 'Wählen Sie eines oder mehrere. Klicken Sie auf ein Gerät, um es links anzuzeigen.',
    stepAddons: 'Add-ons',
    stepAddonsTitle: 'Runden Sie Ihr System ab.',
    stepAddonsIntro: 'Ergänzen Sie Services und optionale Extras. Alles ist später anpassbar.',
    softwarePlan: 'Software-Paket',
    stepOptions: 'Optionen',
    stepOptionsTitle: 'Mehr Leistung für Ihr Setup.',
    stepOptionsIntro: 'Optionale PayMyDine-Module. Zu jedem Paket hinzufügbar — jederzeit anpassbar.',
    stepPayment: 'Zahlung',
    stepPaymentTitle: 'Wie möchten Sie bezahlen?',
    stepPaymentIntro: 'Wählen Sie das Geschäftsmodell, das zu Ihrem Restaurant passt.',
    oneTime: 'Einmalig',
    oneTimeDesc: 'Hardware direkt kaufen. Bester Preis.',
    installments: 'Ratenzahlung',
    installmentsDesc: 'Investition monatlich verteilen — Zahlungsplan anfragen.',
    stepInstall: 'Installation',
    stepInstallTitle: 'Wie sollen wir installieren?',
    stepInstallIntro: 'Richten Sie die Geräte selbst ein oder überlassen Sie es unserem Team.',
    selfInstall: 'Selbst installieren',
    selfInstallDesc: 'Plug & Play mit unseren Anleitungen.',
    proInstall: 'Professionelle Installation',
    proInstallDesc: 'Unser Team installiert und konfiguriert Ihre Geräte.',
    stepForm: 'Anfrage',
    stepFormTitle: 'Bereit für den Start?',
    stepFormIntro: 'Senden Sie Ihre Konfiguration. Wir bestätigen Preis, Verfügbarkeit und Lieferung innerhalb eines Werktags.',
    summaryTitle: 'Ihre Konfiguration',
    summaryDevices: 'Geräte',
    summaryAddons: 'Add-ons & Services',
    summaryOptions: 'Optionen',
    summaryPayment: 'Zahlung',
    summaryInstall: 'Installation',
    summarySoftware: 'Software-Paket',
    summaryEmpty: 'Noch keine Geräte ausgewählt.',
    summaryTotal: 'Geschätzte Einmal-Summe',
    summarySoftwareTotal: 'Geschätzte Monatssumme',
    summaryPriceNote: 'Geschätzte Preise. Endgültiges Angebot, Steuern und Lieferung bestätigt unser Team.',
    name: 'Vollständiger Name',
    email: 'Geschäftliche E-Mail',
    phone: 'Telefon',
    company: 'Restaurantname',
    country: 'Land',
    city: 'Stadt',
    message: 'Gibt es etwas, das wir wissen sollten? (optional)',
    messagePlaceholder: 'Tische, Standorte, aktuelles Kassensystem, Starttermin …',
    submit: 'Konfigurationsanfrage senden',
    submitting: 'Wird gesendet…',
    successTitle: 'Konfigurationsanfrage erhalten',
    successBody: 'Ihr Setup wurde gespeichert. Unser Team sendet Ihnen innerhalb eines Werktags ein persönliches Angebot.',
    reference: 'Referenz',
    done: 'Fertig',
    error: 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut oder rufen Sie uns an.',
    faqTitle: 'Häufige Fragen',
    faqs: [
      ['Was passiert nach dem Absenden?', 'Unser Team prüft Ihre Konfiguration, bestätigt Preise und Verfügbarkeit und meldet sich innerhalb eines Werktags.'],
      ['Kann ich Geräte oder Mengen später ändern?', 'Ja. Die Konfiguration ist ein Ausgangspunkt; wir passen Geräte, Add-ons und Mengen vor der Bestätigung an.'],
      ['Brauche ich ein Software-Paket zu den Geräten?', 'Sie können nur Hardware anfragen oder ein Software-Paket ergänzen. Wir beraten Sie passend zu Ihrem Restaurant.'],
      ['Liefern und installieren Sie die Geräte?', 'Ja. Wählen Sie Selbstinstallation mit unseren Anleitungen oder die professionelle Installation durch unser Team.']
    ]
  },
  tr: {
    eyebrow: 'PayMyDine Donanım Yapılandırıcısı',
    title: 'Restoranınızın cihaz kurulumunu oluşturun.',
    intro: 'Cihazları, ek hizmetleri ve seçenekleri seçin. Yapılandırmanızı gönderin; ekibimiz fiyat, stok ve teslimatı onaylasın.',
    previewTitle: 'Seçiminiz',
    previewEmpty: 'Burada önizlemek için bir cihaz seçin.',
    add: 'Ekle',
    addDevice: 'Cihaz ekle',
    qty: 'Adet',
    priceOnRequest: 'Fiyat talep üzerine',
    free: 'Ücretsiz',
    perMonth: '/ ay',
    stepDevices: 'Cihazlar',
    stepDevicesTitle: 'Hangi cihazlara ihtiyacınız var?',
    stepDevicesIntro: 'Bir veya daha fazla seçin. Sol tarafta önizlemek için bir cihaza tıklayın.',
    stepAddons: 'Ek hizmetler',
    stepAddonsTitle: 'Sisteminizi tamamlayın.',
    stepAddonsIntro: 'Hizmetler ve isteğe bağlı ekstralar ekleyin. Daha sonra her şeyi değiştirebilirsiniz.',
    softwarePlan: 'Yazılım paketi',
    stepOptions: 'Seçenekler',
    stepOptionsTitle: 'Kurulumunuza daha fazla güç katın.',
    stepOptionsIntro: 'İsteğe bağlı PayMyDine modülleri. Her pakete eklenebilir — daha sonra yükseltin veya kaldırın.',
    stepPayment: 'Ödeme',
    stepPaymentTitle: 'Nasıl ödemek istersiniz?',
    stepPaymentIntro: 'Restoranınıza uygun ticari modeli seçin.',
    oneTime: 'Tek seferde',
    oneTimeDesc: 'Donanımın sahibi olun. En avantajlı seçenek.',
    installments: 'Taksitli',
    installmentsDesc: 'Yatırımı aylık olarak yayın — ödeme planı talep edin.',
    stepInstall: 'Kurulum',
    stepInstallTitle: 'Kurulumu nasıl yapalım?',
    stepInstallIntro: 'Cihazları kendiniz kurun veya ekibimiz halletsin.',
    selfInstall: 'Kendim kurarım',
    selfInstallDesc: 'Kurulum rehberlerimizle tak-çalıştır.',
    proInstall: 'Profesyonel kurulum',
    proInstallDesc: 'Ekibimiz cihazlarınızı kurar ve yapılandırır.',
    stepForm: 'Talep',
    stepFormTitle: 'Başlamaya hazır mısınız?',
    stepFormIntro: 'Yapılandırmanızı gönderin. Fiyat, stok ve teslimatı bir iş günü içinde onaylayalım.',
    summaryTitle: 'Yapılandırmanız',
    summaryDevices: 'Cihazlar',
    summaryAddons: 'Ek hizmetler',
    summaryOptions: 'Seçenekler',
    summaryPayment: 'Ödeme',
    summaryInstall: 'Kurulum',
    summarySoftware: 'Yazılım paketi',
    summaryEmpty: 'Henüz cihaz seçilmedi.',
    summaryTotal: 'Tahmini tek seferlik toplam',
    summarySoftwareTotal: 'Tahmini aylık toplam',
    summaryPriceNote: 'Tahmini fiyatlar. Nihai teklif, vergiler ve teslimat ekibimiz tarafından onaylanır.',
    name: 'Ad soyad',
    email: 'İş e-postası',
    phone: 'Telefon',
    company: 'Restoran adı',
    country: 'Ülke',
    city: 'Şehir',
    message: 'Bilmemiz gereken başka bir şey var mı? (isteğe bağlı)',
    messagePlaceholder: 'Masa sayısı, şubeler, mevcut POS, tercih edilen başlangıç tarihi…',
    submit: 'Yapılandırma talebini gönder',
    submitting: 'Gönderiliyor…',
    successTitle: 'Yapılandırma talebiniz alındı',
    successBody: 'Kurulumunuz kaydedildi. Ekibimiz bir iş günü içinde size özel teklifi gönderecek.',
    reference: 'Referans',
    done: 'Tamam',
    error: 'Bir şeyler ters gitti. Lütfen tekrar deneyin veya bizi arayın.',
    faqTitle: 'Sık sorulan sorular',
    faqs: [
      ['Talebi gönderdikten sonra ne olur?', 'Ekibimiz yapılandırmanızı inceler, fiyat ve stok durumunu onaylar ve bir iş günü içinde sizinle iletişime geçer.'],
      ['Cihazları veya adetleri sonradan değiştirebilir miyim?', 'Evet. Yapılandırma bir başlangıç noktasıdır; sipariş onayından önce cihazları, ek hizmetleri ve adetleri güncelleyebiliriz.'],
      ['Cihazlarla birlikte yazılım paketi gerekli mi?', 'Sadece donanım talep edebilir veya bir yazılım paketi ekleyebilirsiniz. Restoranınıza uygun olanı seçmenize yardımcı oluruz.'],
      ['Cihazları teslim edip kuruyor musunuz?', 'Evet. Rehberlerimizle kendiniz kurabilir veya profesyonel kurulumu ekibimize bırakabilirsiniz.']
    ]
  }
};

const LOCALE_KEY = (locale) => (['en', 'de', 'tr'].includes(locale) ? locale : 'en');

function localName(item, locale) {
  return (item.names && (item.names[locale] || item.names.en)) || '';
}

function localCategory(item, locale) {
  return (item.categories && (item.categories[locale] || item.categories.en)) || '';
}

function localDesc(item, locale) {
  return (item.desc && (item.desc[locale] || item.desc.en)) || '';
}

function formatMoney(amount, currency) {
  if (amount == null) return '';
  const value = Math.round(Number(amount));
  if (currency === 'TRY') {
    return `₺${new Intl.NumberFormat('tr-TR').format(value)}`;
  }
  return `€${new Intl.NumberFormat('en-US').format(value)}`;
}

export default function DeviceConfigurator({ locale = 'en' }) {
  const lk = LOCALE_KEY(locale);
  const t = TEXT[lk];
  const [currency, setCurrency] = useState(lk === 'tr' ? 'TRY' : 'EUR');
  const [active, setActive] = useState('k100');
  const [qty, setQty] = useState({});
  const [addons, setAddons] = useState([]);
  const [software, setSoftware] = useState('essential');
  const [optionQty, setOptionQty] = useState({});
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [status, setStatus] = useState('idle');
  const [reference, setReference] = useState('');

  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host === 'www.paymydine.com.tr' || host === 'paymydine.com.tr') {
      setCurrency('TRY');
    }
    const params = new URLSearchParams(window.location.search);
    const pre = params.get('device');
    if (pre && SHOP_DEVICES.some((d) => d.id === pre)) {
      setActive(pre);
      setQty((current) => ({ ...current, [pre]: 1 }));
    }
  }, []);

  const selectedDevices = useMemo(
    () => SHOP_DEVICES.filter((device) => (qty[device.id] || 0) > 0),
    [qty]
  );
  const activeDevice = SHOP_DEVICES.find((d) => d.id === active) || SHOP_DEVICES[0];
  const selectedAddons = SHOP_ADDONS.filter((a) => addons.includes(a.id));
  const selectedOptions = SHOP_OPTIONS.filter((o) => (optionQty[o.id] || 0) > 0);
  const softwarePlan = SOFTWARE_PLANS.find((p) => p.id === software) || SOFTWARE_PLANS[0];
  const softwarePrice = softwarePlan.prices[currency];
  const softwarePriceLabel = softwarePrice != null ? `${formatMoney(softwarePrice, currency)} ${t.perMonth}` : '';
  const gallery = activeDevice.gallery && activeDevice.gallery.length ? activeDevice.gallery : [activeDevice.image];
  const currentImage = gallery[galleryIndex % gallery.length] || activeDevice.image;
  const subtotal =
    selectedDevices.reduce((sum, device) => sum + (qty[device.id] || 0) * (device.prices?.[currency] || 0), 0) +
    selectedAddons.reduce((sum, addon) => sum + (addon.prices?.[currency] || 0), 0);
  const optionsMonthly = selectedOptions.reduce((sum, option) => sum + (optionQty[option.id] || 0) * (option.prices?.[currency] || 0), 0);
  const monthlyTotal = (softwarePrice || 0) + optionsMonthly;

  useEffect(() => {
    setGalleryIndex(0);
  }, [active]);

  useEffect(() => {
    if (gallery.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setGalleryIndex((index) => (index + 1) % gallery.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [active, gallery.length]);

  function changeQty(id, delta) {
    setQty((current) => {
      const next = Math.max(0, Math.min(99, (current[id] || 0) + delta));
      const updated = { ...current, [id]: next };
      if (next === 0) delete updated[id];
      return updated;
    });
    if (delta > 0) setActive(id);
  }

  function selectDevice(id) {
    setActive(id);
    setQty((current) => (current[id] ? current : { ...current, [id]: 1 }));
  }

  function toggle(list, setter, id) {
    setter((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  function changeOptionQty(id, delta) {
    setOptionQty((current) => {
      const next = Math.max(0, Math.min(99, (current[id] || 0) + delta));
      const updated = { ...current, [id]: next };
      if (next === 0) delete updated[id];
      return updated;
    });
  }

  function summaryText() {
    const lines = [];
    lines.push(`Configuration: PayMyDine hardware`);
    if (selectedDevices.length === 0) {
      lines.push('Devices: none selected');
    } else {
      lines.push('Devices:');
      selectedDevices.forEach((device) => {
        lines.push(`- ${localName(device, lk)} (${localCategory(device, lk)}) x${qty[device.id]} — ${formatMoney((device.prices?.[currency] || 0) * qty[device.id], currency)}`);
      });
    }
    if (selectedAddons.length) {
      lines.push('Add-ons:');
      selectedAddons.forEach((addon) => lines.push(`- ${localName(addon, lk)} — ${formatMoney(addon.prices?.[currency] || 0, currency)}`));
    }
    if (selectedOptions.length) {
      lines.push('Options (monthly):');
      selectedOptions.forEach((option) => lines.push(`- ${localName(option, lk)} x${optionQty[option.id]} — ${formatMoney((option.prices?.[currency] || 0) * optionQty[option.id], currency)} ${t.perMonth}`));
    }
    lines.push(`Software plan: ${localName(softwarePlan, lk)}${softwarePriceLabel ? ` (${softwarePriceLabel})` : ''}`);
    lines.push(`Estimated one-time total: ${formatMoney(subtotal, currency)}`);
    if (monthlyTotal > 0) lines.push(`Estimated monthly total: ${formatMoney(monthlyTotal, currency)} ${t.perMonth}`);
    lines.push(`Currency: ${currency}`);
    return lines.join('\n');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const userMessage = String(data.message || '').trim();
    setStatus('sending');
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          type: 'config',
          plan: localName(softwarePlan, lk),
          price: softwarePrice || 'Price on request',
          currency,
          locale: lk,
          page: `/${lk === 'en' ? '' : `${lk}/`}hardware/configure`.replace('//', '/'),
          source: 'hardware_configurator',
          message: `${userMessage ? `${userMessage}\n\n` : ''}--- Configuration ---\n${summaryText()}`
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
    <main className="cfgPage">
      <div className="cfgShell">

          <aside className="cfgPreview" aria-label={t.previewTitle}>
            <div className="cfgPreviewSticky">
              <span className="cfgPreviewLabel">{t.previewTitle}</span>
              <div className="cfgPreviewCard">
                <div className="cfgPreviewStage">
                  <img
                    key={`${activeDevice.id}-${galleryIndex}`}
                    src={currentImage}
                    alt={localName(activeDevice, lk)}
                  />
                  <div className="cfgPreviewOverlay">
                    <span>{localCategory(activeDevice, lk)}</span>
                    <h2>{localName(activeDevice, lk)}</h2>
                    <em>{formatMoney(activeDevice.prices?.[currency], currency)}</em>
                  </div>
                  {gallery.length > 1 ? (
                    <>
                      <button
                        type="button"
                        className="cfgPreviewNav isPrev"
                        aria-label="Previous image"
                        onClick={() => setGalleryIndex((index) => (index - 1 + gallery.length) % gallery.length)}
                      >‹</button>
                      <button
                        type="button"
                        className="cfgPreviewNav isNext"
                        aria-label="Next image"
                        onClick={() => setGalleryIndex((index) => (index + 1) % gallery.length)}
                      >›</button>
                      <div className="cfgPreviewDots">
                        {gallery.map((_, index) => (
                          <button
                            type="button"
                            key={index}
                            className={index === galleryIndex % gallery.length ? 'isActive' : ''}
                            aria-label={`Image ${index + 1}`}
                            onClick={() => setGalleryIndex(index)}
                          />
                        ))}
                      </div>
                    </>
                  ) : null}
                </div>
              </div>
              {selectedDevices.length > 0 ? (
                <div className="cfgPreviewSelected">
                  <span>{t.stepDevices}</span>
                  <div className="cfgPreviewThumbs">
                    {selectedDevices.map((device) => (
                      <button
                        type="button"
                        key={device.id}
                        className={device.id === activeDevice.id ? 'isActive' : ''}
                        onClick={() => setActive(device.id)}
                        aria-label={localName(device, lk)}
                      >
                        <img src={(device.gallery && device.gallery[0]) || device.image} alt="" />
                        <b>{qty[device.id]}</b>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="cfgPreviewHint">{t.previewEmpty}</p>
              )}
            </div>
          </aside>

        <div className="cfgMain">
      <section className="cfgHero">
        <div className="container">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <section className="cfgSection">
        <div className="container cfgLayout">

          <div className="cfgSteps">
            <section className="cfgStep">
              <div className="cfgStepHead">
                <span>01 · {t.stepDevices}</span>
                <h2>{t.stepDevicesTitle}</h2>
                <p>{t.stepDevicesIntro}</p>
              </div>
              <div className="cfgGrid cfgDeviceGrid">
                {SHOP_DEVICES.map((device) => {
                  const count = qty[device.id] || 0;
                  return (
                    <article
                      key={device.id}
                      className={`cfgCard${count > 0 ? ' isSelected' : ''}${active === device.id ? ' isActive' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={count > 0}
                      aria-label={localName(device, lk)}
                      onClick={() => selectDevice(device.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          selectDevice(device.id);
                        }
                      }}
                    >
                      <div className="cfgCardMain">
                        <span className="cfgCardImg">
                          <img src={device.image} alt="" loading="lazy" />
                        </span>
                        <span className="cfgCardCat">{localCategory(device, lk)}</span>
                        <strong>{localName(device, lk)}</strong>
                        <em>{formatMoney(device.prices?.[currency], currency)}</em>
                      </div>
                      <div className="cfgCardAction">
                        {count === 0 ? (
                          <span className="cfgAddBtn">+ {t.add}</span>
                        ) : (
                          <div className="cfgQty" aria-label={t.qty}>
                            <button type="button" onClick={(event) => { event.stopPropagation(); changeQty(device.id, -1); }} aria-label="−">−</button>
                            <b>{count}</b>
                            <button type="button" onClick={(event) => { event.stopPropagation(); changeQty(device.id, 1); }} aria-label="+">+</button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="cfgStep">
              <div className="cfgStepHead">
                <span>02 · {t.stepAddons}</span>
                <h2>{t.stepAddonsTitle}</h2>
                <p>{t.stepAddonsIntro}</p>
              </div>

              <div className="cfgSubBlock">
                <span className="cfgSubLabel">{t.softwarePlan}</span>
                <div className="cfgPlanPills">
                  {SOFTWARE_PLANS.map((plan) => (
                    <button
                      type="button"
                      key={plan.id}
                      className={software === plan.id ? 'isSelected' : ''}
                      onClick={() => setSoftware(plan.id)}
                    >
                      <strong>{localName(plan, lk)}</strong>
                      <span>{plan.prices[currency] != null ? `${formatMoney(plan.prices[currency], currency)} ${t.perMonth}` : '—'}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="cfgGrid cfgAddonGrid">
                {SHOP_ADDONS.map((addon) => {
                  const on = addons.includes(addon.id);
                  return (
                    <article
                      key={addon.id}
                      className={`cfgAddonCard${on ? ' isSelected' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={on}
                      onClick={() => toggle(addons, setAddons, addon.id)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          toggle(addons, setAddons, addon.id);
                        }
                      }}
                    >
                      <div>
                        <strong>{localName(addon, lk)}</strong>
                        <p>{localDesc(addon, lk)}</p>
                        <em>{formatMoney(addon.prices?.[currency], currency)}</em>
                      </div>
                      <span className="cfgToggle" aria-hidden="true">
                        {on ? <Icon name="check" size={16} /> : '+'}
                      </span>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="cfgStep">
              <div className="cfgStepHead">
                <span>03 · {t.stepOptions}</span>
                <h2>{t.stepOptionsTitle}</h2>
                <p>{t.stepOptionsIntro}</p>
              </div>
              <div className="cfgOptionList">
                {SHOP_OPTIONS.map((option) => {
                  const count = optionQty[option.id] || 0;
                  return (
                    <article
                      key={option.id}
                      className={`cfgOptionRow${count > 0 ? ' isSelected' : ''}`}
                      role="button"
                      tabIndex={0}
                      aria-pressed={count > 0}
                      onClick={() => { if (count === 0) changeOptionQty(option.id, 1); }}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault();
                          if (count === 0) changeOptionQty(option.id, 1);
                        }
                      }}
                    >
                      <span className="cfgOptionIcon" aria-hidden="true">
                        <Icon name={option.icon || 'operations'} size={22} />
                      </span>
                      <div className="cfgOptionText">
                        <strong>{localName(option, lk)}</strong>
                        <p>{localDesc(option, lk)}</p>
                        <em>{formatMoney(option.prices?.[currency] || 0, currency)} {t.perMonth}</em>
                      </div>
                      <div className="cfgOptionAction" onClick={(event) => event.stopPropagation()}>
                        {count === 0 ? (
                          <button type="button" className="cfgAddBtn cfgOptionAdd" onClick={() => changeOptionQty(option.id, 1)}>
                            + {t.add}
                          </button>
                        ) : (
                          <div className="cfgQty" aria-label={t.qty}>
                            <button type="button" onClick={() => changeOptionQty(option.id, -1)} aria-label="−">−</button>
                            <b>{count}</b>
                            <button type="button" onClick={() => changeOptionQty(option.id, 1)} aria-label="+">+</button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="cfgStep cfgRequestStep" id="request">
              <div className="cfgStepHead">
                <span>04 · {t.stepForm}</span>
                <h2>{t.stepFormTitle}</h2>
                <p>{t.stepFormIntro}</p>
              </div>

              {status === 'success' ? (
                <div className="cfgSuccess">
                  <span className="cfgSuccessIcon"><Icon name="check" size={26} /></span>
                  <h3>{t.successTitle}</h3>
                  <p>{t.successBody}</p>
                  <div className="cfgRef"><span>{t.reference}</span><strong>{reference}</strong></div>
                  <button type="button" className="button cfgDoneBtn" onClick={() => { setStatus('idle'); setReference(''); }}>
                    {t.done}
                  </button>
                </div>
              ) : (
                <form className="cfgForm" onSubmit={handleSubmit}>
                  <div className="cfgSummary">
                    <span className="cfgSubLabel">{t.summaryTitle}</span>
                    {selectedDevices.length === 0 ? (
                      <p>{t.summaryEmpty}</p>
                    ) : (
                      <ul>
                        {selectedDevices.map((device) => (
                          <li key={device.id}>
                            <span>{localName(device, lk)} <b>× {qty[device.id]}</b></span>
                            <em>{formatMoney((device.prices?.[currency] || 0) * qty[device.id], currency)}</em>
                          </li>
                        ))}
                      </ul>
                    )}
                    <dl>
                      {selectedAddons.length > 0 && (
                        <>
                          <dt>{t.summaryAddons}</dt>
                          <dd>{selectedAddons.map((a) => localName(a, lk)).join(', ')}</dd>
                        </>
                      )}
                      {selectedOptions.length > 0 && (
                        <>
                          <dt>{t.summaryOptions}</dt>
                          <dd>{selectedOptions.map((o) => `${localName(o, lk)} × ${optionQty[o.id] || 1}`).join(', ')}</dd>
                        </>
                      )}
                      <dt>{t.summarySoftware}</dt>
                      <dd>{localName(softwarePlan, lk)} {softwarePriceLabel ? `· ${softwarePriceLabel}` : ''}</dd>
                      <dt><strong>{t.summaryTotal}</strong></dt>
                      <dd><strong>{formatMoney(subtotal, currency)}</strong></dd>
                      {monthlyTotal > 0 ? (
                        <>
                          <dt>{t.summarySoftwareTotal}</dt>
                          <dd>{formatMoney(monthlyTotal, currency)} {t.perMonth}</dd>
                        </>
                      ) : null}
                    </dl>
                    <p className="cfgPriceNote">{t.summaryPriceNote}</p>
                  </div>

                  <div className="cfgFieldGrid">
                    <label>{t.name}<input required name="name" autoComplete="name" /></label>
                    <label>{t.email}<input required type="email" name="email" autoComplete="email" /></label>
                  </div>
                  <div className="cfgFieldGrid">
                    <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" /></label>
                    <label>{t.company}<input required name="company" autoComplete="organization" /></label>
                  </div>
                  <div className="cfgFieldGrid">
                    <label>{t.country}<input name="country" autoComplete="country-name" /></label>
                    <label>{t.city}<input name="city" autoComplete="address-level2" /></label>
                  </div>
                  <label>{t.message}<textarea name="message" rows="3" placeholder={t.messagePlaceholder} /></label>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />

                  {status === 'error' ? <p className="cfgError" role="alert">{t.error}</p> : null}

                  <button type="submit" className="button cfgSubmitBtn" disabled={status === 'sending'}>
                    {status === 'sending' ? t.submitting : t.submit}
                    <Icon name="arrow" size={16} />
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </section>

      <section className="cfgFaqSection">
        <div className="container">
          <h2>{t.faqTitle}</h2>
          <div className="cfgFaqList">
            {t.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
        </div>
      </div>
    </main>
  );
}
