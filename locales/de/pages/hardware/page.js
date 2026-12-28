import HardwareShowcase from '@/components/HardwareShowcase';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('de', '/hardware', {
  title: 'Restaurant-Kassenhardware und Zahlungsgeräte',
  description: 'Entdecken Sie die PayMyDine Hardware: Pro D100 und Pro D200 Desktop-POS, Mini D200, Pro HT 100 Handheld-POS, K100 Selbstbedienungskiosk, KD 100 Küchen-Displaysystem, Mini PT 100 Zahlungsterminal sowie Tischdisplays, Belegdrucker und Kassenschubladen.'
});

const copy = {
  contactHref: '/de/contact',
  hero: {
    eyebrow: 'PayMyDine Hardware',
    title: 'Restaurantgeräte. Bereit für den Service.',
    intro: 'PayMyDine Pro D100, Pro D200 und Mini D200 Desktop-POS, Pro HT 100 Handheld-POS, K100 Selbstbedienungskiosk, KD 100 Küchen-Displaysystem und Mini PT 100 Zahlungsterminal auswählen.',
    primaryCta: 'Hardware-Ausstattung planen',
    secondaryCta: 'Geräte entdecken',
    meta: ['Kaufen', 'Leasen', 'Mieten', 'Ein vernetztes System']
  },
  productsEyebrow: 'Hardware-Auswahl',
  productsTitle: 'Für jede Aufgabe das passende Gerät.',
  productsIntro: 'Mit den nötigen Geräten starten. Später einfach erweitern.',
  productCta: 'Dieses Gerät anfragen',
  products: [
    {
      type: "cashier", shortLabel: "KASSE", category: "Desktop-POS mit einem Display", name: "PayMyDine Pro D100", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "Ein Desktop-POS mit einem Display für den täglichen Kassenbetrieb, das Bestellungen, Tische und Bezahlung an einem klaren Arbeitsplatz bündelt.",
      bullets: ["Kassenarbeitsplatz mit einem Display", "Bestellungen, Tische und Bezahlung an einem Ort", "Mit dem PayMyDine-System verbunden"]
    },
    {
      type: "payment", shortLabel: "ZAHLUNG", category: "Desktop-POS mit zwei Displays", name: "PayMyDine Pro D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "Ein Desktop-POS mit zwei Displays: Mitarbeiterdisplay und Kundenanzeige für einen reibungsloseren Bezahlvorgang.",
      bullets: ["Kasse mit zwei Displays", "Mitarbeiter- und Kundenanzeige", "Für den täglichen Restaurantbetrieb ausgelegt"]
    },
    {
      type: "mini", shortLabel: "MINI", category: "Mini-Desktop-POS mit zwei Displays", name: "PayMyDine Mini D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp",
      body: "Ein kompaktes Mini-Desktop-POS mit zwei Displays für kleinere Tresen und serviceorientierte Bereiche mit wenig Platz.",
      bullets: ["Kompakte Stellfläche am Tresen", "Kasse mit zwei Displays", "Mit dem PayMyDine-System verbunden"]
    },
    {
      type: "mobile", shortLabel: "MOBIL", category: "Handheld-POS", name: "PayMyDine Pro HT 100", image: "/site-assets/hardware-device-20261004/mobile-pos-terminal.webp",
      body: "Ein Handheld-POS zum Aufnehmen von Bestellungen, Prüfen von Tischen und Abschließen von Zahlungen direkt im Servicebereich.",
      bullets: ["Mobiler Serviceablauf", "Zugriff auf Bestellungen und Tische", "Zahlungen direkt im Service"]
    },
    {
      type: "kiosk", shortLabel: "KIOSK", category: "Selbstbedienungskiosk", name: "PayMyDine K100", image: "/site-assets/hardware-device-20261004/kiosk.webp",
      body: "Ein kundenorientierter Bestellbildschirm für Restaurants, die einen schnelleren Selbstbedienungsweg anbieten möchten.",
      bullets: ["Selbstständige Bestellung durch Gäste", "Weniger Druck auf Warteschlangen", "Mit Menü und Bestellablauf verbunden"]
    },
    {
      type: "kds", shortLabel: "KDS", category: "Küchen-Displaysystem", name: "PayMyDine KD 100", image: "/site-assets/hardware-device-20261004/kds.webp",
      body: "Ein Küchenbildschirm, der eingehende Bestellungen und den Vorbereitungsstatus übersichtlich darstellt und Papierbons reduziert.",
      bullets: ["Live-Bestellwarteschlange für die Küche", "Sichtbarer Vorbereitungsstatus", "Klare Übergabe an den Service"]
    },
    {
      type: "payment-terminal", shortLabel: "ZAHLUNG", category: "Mini-Zahlungsterminal", name: "PayMyDine Mini PT 100", image: "/hardware/smart-payment-terminal.webp",
      body: "Ein Mini-Zahlungsterminal für schnelle Karten- und Kontaktloszahlungen am Tresen oder direkt am Tisch.",
      bullets: ["Karten- und Kontaktloszahlungen", "Kompaktes Handgerät", "Passt in den PayMyDine-Zahlungsablauf"]
    },
    {
      type: "table", shortLabel: "QR + PAY", category: "Tischdisplay", name: "Tisch-QR- & Bezahldisplay", image: "/site-assets/hardware-device-20261004/table-qr-pay-display.webp",
      body: "Ein kompaktes Gerät für jeden Tisch, das den QR-Einstieg sichtbar macht und Zahlungen direkt am Tisch unterstützt.",
      bullets: ["QR-Menü und Bestelleinstieg", "Zahlungsablauf am Tisch", "Gut sichtbar direkt am Tisch"]
    },
    {
      type: "printer", shortLabel: "DRUCK", category: "Belege", name: "Belegdrucker", image: "/site-assets/hardware-device-20261004/printer.webp",
      body: "Zuverlässiger Druck für Kundenbelege und operative Bestellbons überall dort, wo Papier weiterhin Teil des Ablaufs ist.",
      bullets: ["Schneller Belegdruck", "Kompaktes Format am Tresen", "Passend zum Kassensystem"]
    },
    {
      type: "drawer", shortLabel: "BAR", category: "Bargeld", name: "Kassenschublade", image: "/site-assets/hardware-device-20261004/cash-drawer.webp",
      body: "Eine sichere Kassenschublade für Restaurants, die neben Karten- und digitalen Zahlungen weiterhin Bargeld annehmen.",
      bullets: ["Sichere Bargeldaufbewahrung", "Für den Kassenbereich ausgelegt", "Passend zum Kassenablauf"]
    }
  ],
  ecosystem: {
    eyebrow: 'Ein vernetztes Setup',
    title: 'Geräte, die zusammenarbeiten.',
    body: 'Tische, Kasse, Küche und Selbstbedienung verbinden.',
    steps: ['Tisch & Gast', 'Kasse & Zahlung', 'Küche & Druck', 'Kiosk & Wachstum']
  },
  options: {
    eyebrow: 'Flexible Geschäftsmodelle',
    title: 'Geräte kaufen, leasen oder mieten.',
    body: 'Wählen Sie das Modell, das zu Budget, Rollout-Plan und gewünschter Nutzungsdauer passt.',
    items: [
      { title: 'Kaufen', body: 'Besitzen Sie die Hardware direkt und bauen Sie ein langfristiges Setup für Ihr Restaurant auf.' },
      { title: 'Leasen', body: 'Verteilen Sie die Hardwarekosten über einen längeren Zeitraum mit einer planbaren monatlichen Struktur.' },
      { title: 'Mieten', body: 'Nutzen Sie ein flexibles Mietmodell für kurzfristige, saisonale oder wechselnde Hardwareanforderungen.' }
    ],
    note: 'Verfügbarkeit, Konfiguration und Konditionen können je nach Markt, Restaurant-Setup und ausgewähltem Zahlungsanbieter variieren.'
  },
  finalCta: {
    eyebrow: 'Setup zusammenstellen',
    title: 'Die passende Hardware für Ihr Restaurant.',
    body: 'Nennen Sie Tischanzahl, Serviceablauf und Zahlungsbedarf.',
    button: 'Mit dem Vertrieb sprechen'
  }
};

export default function HardwarePage() {
  return <HardwareShowcase copy={copy} />;
}
