import styles from './HomeHardwareRunway.module.css';

const DEVICE_IMAGES = {
  d100: '/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp',
  d200: '/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp',
  miniD200: '/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp',
  ht100: '/site-assets/hardware-device-20261004/mobile-pos-terminal.webp',
  k100: '/site-assets/hardware-device-20261004/kiosk.webp',
  kd100: '/site-assets/hardware-device-20261004/kds.webp',
  pt100: '/hardware/smart-payment-terminal.webp',
  table: '/site-assets/hardware-device-20261004/table-qr-pay-display.webp',
  printer: '/site-assets/hardware-device-20261004/printer.webp',
  drawer: '/site-assets/hardware-device-20261004/cash-drawer.webp'
};

const COPY = {
  en: {
    eyebrow: 'PayMyDine Hardware',
    title: 'Devices built for restaurant service.',
    body: 'From QR displays to cashier terminals, kitchen screens and kiosks.',
    cta: 'Explore all hardware',
    productsLabel: 'PayMyDine restaurant hardware',
    devices: [
      { role: 'Single-Screen Desktop POS', name: 'Single-Screen Desktop POS', image: DEVICE_IMAGES.d100, position: 'center' },
      { role: 'Dual-Screen Desktop POS', name: 'Dual-Screen Desktop POS', image: DEVICE_IMAGES.d200, position: 'center' },
      { role: 'Mini Dual-Screen Desktop POS', name: 'Mini Dual-Screen Desktop POS', image: DEVICE_IMAGES.miniD200, position: 'center' },
      { role: 'Handheld POS', name: 'Handheld POS', image: DEVICE_IMAGES.ht100, position: 'center' },
      { role: 'Self-Service Kiosk', name: 'Self-Service Kiosk', image: DEVICE_IMAGES.k100, position: 'center' },
      { role: 'Kitchen Display System', name: 'Kitchen Display System', image: DEVICE_IMAGES.kd100, position: 'center' },
      { role: 'Mini Payment Terminal', name: 'Mini Payment Terminal', image: DEVICE_IMAGES.pt100, position: 'center' },
      { role: 'Table-side Display', name: 'Table QR & Pay Display', image: DEVICE_IMAGES.table, position: 'center' },
      { role: 'Receipts', name: 'Printer', image: DEVICE_IMAGES.printer, position: 'center' },
      { role: 'Cash handling', name: 'Cash Drawer', image: DEVICE_IMAGES.drawer, position: 'center' }
    ]
  },
  tr: {
    eyebrow: 'PayMyDine Donanım',
    title: 'Restoranınız için doğru cihazlar.',
    body: 'Masa ekranından kasaya, mutfaktan self servis kioska kadar.',
    cta: 'Tüm donanımı keşfet',
    productsLabel: 'PayMyDine restoran donanımları',
    devices: [
      { role: 'Tek Ekranlı Masaüstü POS', name: 'Tek Ekranlı Masaüstü POS', image: DEVICE_IMAGES.d100, position: 'center' },
      { role: 'Çift Ekranlı Masaüstü POS', name: 'Çift Ekranlı Masaüstü POS', image: DEVICE_IMAGES.d200, position: 'center' },
      { role: 'Mini Çift Ekranlı Masaüstü POS', name: 'Mini Çift Ekranlı Masaüstü POS', image: DEVICE_IMAGES.miniD200, position: 'center' },
      { role: 'El Terminali POS', name: 'El Terminali POS', image: DEVICE_IMAGES.ht100, position: 'center' },
      { role: 'Self-Servis Kiosk', name: 'Self-Servis Kiosk', image: DEVICE_IMAGES.k100, position: 'center' },
      { role: 'Mutfak Ekran Sistemi', name: 'Mutfak Ekran Sistemi', image: DEVICE_IMAGES.kd100, position: 'center' },
      { role: 'Mini Ödeme Terminali', name: 'Mini Ödeme Terminali', image: DEVICE_IMAGES.pt100, position: 'center' },
      { role: 'Masa Ekranı', name: 'Masa QR ve Ödeme Ekranı', image: DEVICE_IMAGES.table, position: 'center' },
      { role: 'Fişler', name: 'Fiş Yazıcısı', image: DEVICE_IMAGES.printer, position: 'center' },
      { role: 'Nakit', name: 'Nakit Çekmecesi', image: DEVICE_IMAGES.drawer, position: 'center' }
    ]
  },
  de: {
    eyebrow: 'PayMyDine Hardware',
    title: 'Geräte für den Restaurantalltag.',
    body: 'Vom Tischdisplay über die Kasse bis zu Küche und Selbstbedienung.',
    cta: 'Alle Hardware entdecken',
    productsLabel: 'PayMyDine Hardware für Restaurants',
    devices: [
      { role: 'Desktop-POS mit einem Display', name: 'Desktop-POS mit einem Display', image: DEVICE_IMAGES.d100, position: 'center' },
      { role: 'Desktop-POS mit zwei Displays', name: 'Desktop-POS mit zwei Displays', image: DEVICE_IMAGES.d200, position: 'center' },
      { role: 'Mini-Desktop-POS mit zwei Displays', name: 'Mini-Desktop-POS mit zwei Displays', image: DEVICE_IMAGES.miniD200, position: 'center' },
      { role: 'Handheld-POS', name: 'Handheld-POS', image: DEVICE_IMAGES.ht100, position: 'center' },
      { role: 'Selbstbedienungskiosk', name: 'Selbstbedienungskiosk', image: DEVICE_IMAGES.k100, position: 'center' },
      { role: 'Küchen-Displaysystem', name: 'Küchen-Displaysystem', image: DEVICE_IMAGES.kd100, position: 'center' },
      { role: 'Mini-Zahlungsterminal', name: 'Mini-Zahlungsterminal', image: DEVICE_IMAGES.pt100, position: 'center' },
      { role: 'Tischdisplay', name: 'Tisch-QR- & Bezahldisplay', image: DEVICE_IMAGES.table, position: 'center' },
      { role: 'Belege', name: 'Belegdrucker', image: DEVICE_IMAGES.printer, position: 'center' },
      { role: 'Bargeld', name: 'Kassenschublade', image: DEVICE_IMAGES.drawer, position: 'center' }
    ]
  },
  ar: {
    eyebrow: 'أجهزة PayMyDine',
    title: 'أجهزة تناسب عمل مطعمك.',
    body: 'من شاشة الطاولة والكاشير إلى المطبخ وأجهزة الخدمة الذاتية.',
    cta: 'استكشف جميع الأجهزة',
    productsLabel: 'أجهزة PayMyDine للمطاعم',
    devices: [
      { role: 'نقطة بيع مكتبية بشاشة واحدة', name: 'نقطة بيع مكتبية بشاشة واحدة', image: DEVICE_IMAGES.d100, position: 'center' },
      { role: 'نقطة بيع مكتبية بشاشتين', name: 'نقطة بيع مكتبية بشاشتين', image: DEVICE_IMAGES.d200, position: 'center' },
      { role: 'نقطة بيع مكتبية مصغرة بشاشتين', name: 'نقطة بيع مكتبية مصغرة بشاشتين', image: DEVICE_IMAGES.miniD200, position: 'center' },
      { role: 'نقطة بيع محمولة باليد', name: 'نقطة بيع محمولة باليد', image: DEVICE_IMAGES.ht100, position: 'center' },
      { role: 'كشك الخدمة الذاتية', name: 'كشك الخدمة الذاتية', image: DEVICE_IMAGES.k100, position: 'center' },
      { role: 'نظام شاشة المطبخ', name: 'نظام شاشة المطبخ', image: DEVICE_IMAGES.kd100, position: 'center' },
      { role: 'طرفية دفع مصغرة', name: 'طرفية دفع مصغرة', image: DEVICE_IMAGES.pt100, position: 'center' },
      { role: 'شاشة الطاولة', name: 'Table QR & Pay Display', image: DEVICE_IMAGES.table, position: 'center' },
      { role: 'الإيصالات', name: 'Printer', image: DEVICE_IMAGES.printer, position: 'center' },
      { role: 'النقد', name: 'Cash Drawer', image: DEVICE_IMAGES.drawer, position: 'center' }
    ]
  }
};

function hardwareHref(locale) {
  const base = locale === 'en' ? '/hardware' : `/${locale}/hardware`;
  return `${base}#hardware-products`;
}

export default function HomeHardwareRunway({ locale = 'en' }) {
  const copy = COPY[locale] || COPY.en;
  const href = hardwareHref(locale);
  const titleId = `home-hardware-title-${locale}`;

  return (
    <section className={styles.section} aria-labelledby={titleId}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <div className={styles.introCopy}>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h2 id={titleId}>{copy.title}</h2>
            <p>{copy.body}</p>
          </div>

          <a className={styles.allHardwareLink} href={href}>
            {copy.cta}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className={styles.rail} data-main-pin>
          <div className={styles.grid} role="list" aria-label={copy.productsLabel}>
            {copy.devices.map((device, index) => (
              <a
                className={styles.card}
                href={href}
                role="listitem"
                key={device.name}
                data-card={index + 1}
              >
                <img
                  className={styles.cardImage}
                  src={device.image}
                  alt={device.name}
                  width="1448"
                  height="1086"
                  loading="eager"
                  decoding="async"
                  style={{ objectPosition: device.position }}
                />
                <span className={styles.cardShade} aria-hidden="true" />

                <span className={styles.cardCopy}>
                  <strong>{device.name}</strong>
                </span>

                <span className={styles.arrow} aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
