import HardwareShowcase from '@/components/HardwareShowcase';

export const metadata = {
  title: 'Restoran POS Donanımı ve Ödeme Cihazları',
  description: 'PayMyDine restoran donanımlarını keşfedin: Pro D100 ve Pro D200 masaüstü POS, Mini D200, Pro HT 100 el terminali POS, K100 self servis kiosk, KD 100 mutfak ekran sistemi, Mini PT 100 ödeme terminali; masa QR ekranı, fiş yazıcısı ve nakit çekmecesi.'
};

const copy = {
  contactHref: '/tr/contact',
  hero: {
    eyebrow: 'PayMyDine Donanım',
    title: 'Servise hazır restoran donanımı.',
    intro: 'Günlük servis için PayMyDine Pro D100, Pro D200 ve Mini D200 masaüstü POS, Pro HT 100 el terminali POS, K100 self servis kiosk, KD 100 mutfak ekran sistemi ve Mini PT 100 ödeme terminali arasından seçim yapın.',
    primaryCta: 'Donanım kurulumunu planla',
    secondaryCta: 'Cihazları keşfet',
    meta: ['Satın al', 'Finansal kiralama', 'Kiralama', 'Tek bağlantılı ekosistem']
  },
  productsEyebrow: 'Donanım seçenekleri',
  productsTitle: 'Masadan mutfağa, her cihazın net bir görevi var.',
  productsIntro: 'Bugün ihtiyacınız olan donanımı seçin; restoranınız ve servis modeliniz büyüdükçe kurulumu genişletin.',
  productCta: 'Bu cihazı sor',
  products: [
    {
      type: "cashier", shortLabel: "POS", category: "Tek Ekranlı Masaüstü POS", name: "PayMyDine Pro D100", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "Günlük kasa hizmeti için siparişleri, masaları ve ödemeyi tek bir net istasyonda toplayan tek ekranlı masaüstü POS.",
      bullets: ["Tek ekranlı kasa istasyonu", "Sipariş, masa ve ödeme tek yerde", "PayMyDine kurulumuna bağlı çalışma"]
    },
    {
      type: "payment", shortLabel: "PAY", category: "Çift Ekranlı Masaüstü POS", name: "PayMyDine Pro D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "Personel ekranı ve müşteri ekranıyla daha akıcı bir ödeme için çift ekranlı masaüstü POS.",
      bullets: ["Çift ekranlı kasa kurulumu", "Personel ve müşteri ekranları", "Günlük restoran servisine uygun"]
    },
    {
      type: "mini", shortLabel: "MINI", category: "Mini Çift Ekranlı Masaüstü POS", name: "PayMyDine Mini D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp",
      body: "Küçük kasalar ve alanın önemli olduğu yoğun servis alanları için kompakt mini çift ekranlı masaüstü POS.",
      bullets: ["Kompakt kasa alanı", "Çift ekranlı kasa kurulumu", "PayMyDine kurulumuna bağlı çalışma"]
    },
    {
      type: "mobile", shortLabel: "MOBİL", category: "El Terminali POS", name: "PayMyDine Pro HT 100", image: "/site-assets/hardware-device-20261004/mobile-pos-terminal.webp",
      body: "Sipariş almak, masaları kontrol etmek ve ödemeyi servis alanında tamamlamak için taşınabilir el terminali POS.",
      bullets: ["Taşınabilir servis akışı", "Sipariş ve masa erişimi", "Ödeme için hazır kullanım"]
    },
    {
      type: "kiosk", shortLabel: "KIOSK", category: "Self-Servis Kiosk", name: "PayMyDine K100", image: "/site-assets/hardware-device-20261004/kiosk.webp",
      body: "Daha hızlı bir self servis sipariş yolu sunmak isteyen restoranlar için müşteriye dönük sipariş ekranı.",
      bullets: ["Müşterinin kendi siparişini vermesi", "Kuyruk baskısını azaltma", "Bağlantılı menü ve sipariş akışı"]
    },
    {
      type: "kds", shortLabel: "KDS", category: "Mutfak Ekran Sistemi", name: "PayMyDine KD 100", image: "/site-assets/hardware-device-20261004/kds.webp",
      body: "Dağınık kağıt fişlerin yerine gelen siparişleri ve hazırlık durumunu net bir ekranda gösteren mutfak çözümü.",
      bullets: ["Canlı mutfak sipariş kuyruğu", "Hazırlık durumu görünürlüğü", "Servise net teslimat"]
    },
    {
      type: "payment-terminal", shortLabel: "PAY", category: "Mini Ödeme Terminali", name: "PayMyDine Mini PT 100", image: "/hardware/smart-payment-terminal.webp",
      body: "Kasada veya masada hızlı kart ve temassız ödemeler için mini ödeme terminali.",
      bullets: ["Kart ve temassız ödemeler", "Kompakt el tipi format", "PayMyDine ödeme akışına uyum"]
    },
    {
      type: "table", shortLabel: "QR + PAY", category: "Masa Ekranı", name: "Masa QR ve Ödeme Ekranı", image: "/site-assets/hardware-device-20261004/table-qr-pay-display.webp",
      body: "Her masa için kompakt bir cihaz. Müşteriye QR erişimini görünür tutar ve masa başı ödeme akışını destekler.",
      bullets: ["QR menü ve sipariş girişi", "Masa başı ödeme akışı", "Masada sürekli görünür erişim"]
    },
    {
      type: "printer", shortLabel: "PRINT", category: "Fişler", name: "Fiş Yazıcısı", image: "/site-assets/hardware-device-20261004/printer.webp",
      body: "Kağıdın hâlâ iş akışının bir parçası olduğu noktalarda müşteri fişleri ve operasyon çıktıları için güvenilir yazdırma.",
      bullets: ["Hızlı fiş yazdırma", "Kompakt kasa kullanımı", "POS kurulumu ile birlikte çalışma"]
    },
    {
      type: "drawer", shortLabel: "CASH", category: "Nakit", name: "Nakit Çekmecesi", image: "/site-assets/hardware-device-20261004/cash-drawer.webp",
      body: "Kart ve dijital ödemelerin yanında nakit kabul eden restoranlar için güvenli kasa çekmecesi.",
      bullets: ["Güvenli nakit saklama", "Kasa kullanımına uygun yapı", "Ana ödeme akışına uyum"]
    }
  ],
  ecosystem: {
    eyebrow: 'Tek bağlantılı kurulum',
    title: 'Tek bir restoran sistemi gibi çalışan donanım.',
    body: 'Müşteri masası, kasa, ödeme, mutfak ve self servis yolculuğunu aynı PayMyDine operasyon ortamına bağlı tutun.',
    steps: ['Masa ve müşteri', 'POS ve ödeme', 'Mutfak ve yazıcı', 'Kiosk ve büyüme']
  },
  options: {
    eyebrow: 'Esnek ticari seçenekler',
    title: 'Restoranınıza uygun kurulumu satın alın, finansal kiralayın veya kiralayın.',
    body: 'Bütçenize, yaygınlaştırma planınıza ve kullanım sürenize uygun modeli seçin.',
    items: [
      { title: 'Satın al', body: 'Donanımın sahibi olun ve restoranınız için uzun vadeli bir kurulum oluşturun.' },
      { title: 'Finansal kiralama', body: 'Donanım maliyetini daha uzun bir döneme yayarak öngörülebilir aylık bir yapı kullanın.' },
      { title: 'Kiralama', body: 'Kısa dönem, sezonluk veya değişen donanım ihtiyaçları için daha esnek bir model kullanın.' }
    ],
    note: 'Donanım bulunabilirliği, yapılandırma ve ticari koşullar pazara, restoran kurulumuna ve seçilen ödeme sağlayıcısına göre değişebilir.'
  },
  finalCta: {
    eyebrow: 'Kurulumunuzu oluşturun',
    title: 'Restoranınızın nasıl servis verdiğini anlatın. Donanımı buna göre planlayalım.',
    body: 'Masa sayınızı, servis modelinizi, kasa yapınızı, mutfak akışınızı ve ödeme ihtiyaçlarınızı paylaşın. Buradan pratik bir donanım paketi çıkarabiliriz.',
    button: 'Satış ekibiyle görüş'
  }
};

export default function HardwarePage() {
  return <HardwareShowcase copy={copy} />;
}
