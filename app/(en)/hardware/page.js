import HardwareShowcase from '@/components/HardwareShowcase';
import { metadataForRoute } from '@/lib/seo';

export const metadata = metadataForRoute('en', '/hardware', {
  title: 'Restaurant POS Hardware and Payment Devices',
  description: 'Explore the PayMyDine hardware portfolio: Pro D100 and Pro D200 desktop POS, Mini D200, Pro HT 100 handheld POS, K100 self-service kiosk, KD 100 kitchen display, Mini PT 100 payment terminal, plus table QR displays, printers and cash drawers.'
});

const copy = {
  contactHref: '/contact',
  hero: {
    eyebrow: 'PayMyDine Hardware',
    title: 'Restaurant devices. Ready for service.',
    intro: 'Choose PayMyDine Pro D100, Pro D200 and Mini D200 desktop POS, the Pro HT 100 handheld POS, K100 kiosk, KD 100 kitchen display and Mini PT 100 payment terminal.',
    primaryCta: 'Plan my hardware setup',
    secondaryCta: 'Explore the devices',
    meta: ['Buy', 'Lease', 'Rent', 'One connected ecosystem']
  },
  productsEyebrow: 'Hardware range',
  productsTitle: 'The right device for every task.',
  productsIntro: 'Start with the devices you need. Add more when you grow.',
  productCta: 'Ask about this device',
  products: [
    {
      type: "cashier", shortLabel: "POS", category: "Single-Screen Desktop POS", name: "PayMyDine Pro D100", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "A single-screen desktop POS for daily counter service, keeping orders, tables and checkout in one clear workstation.",
      bullets: ["Single-screen counter workstation", "Orders, tables and checkout in one place", "Connected to the PayMyDine setup"]
    },
    {
      type: "payment", shortLabel: "PAY", category: "Dual-Screen Desktop POS", name: "PayMyDine Pro D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "A dual-screen desktop POS with a staff display and a customer-facing display for a smoother checkout.",
      bullets: ["Dual-screen checkout setup", "Staff and customer displays", "Built for daily restaurant service"]
    },
    {
      type: "mini", shortLabel: "MINI", category: "Mini Dual-Screen Desktop POS", name: "PayMyDine Mini D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp",
      body: "A compact mini dual-screen desktop POS for smaller counters and busy service areas where space matters.",
      bullets: ["Compact counter footprint", "Dual-screen checkout setup", "Connected to the PayMyDine setup"]
    },
    {
      type: "mobile", shortLabel: "MOBILE", category: "Handheld POS", name: "PayMyDine Pro HT 100", image: "/site-assets/hardware-device-20261004/mobile-pos-terminal.webp",
      body: "A handheld POS for taking orders, checking tables and completing payments directly on the restaurant floor.",
      bullets: ["Portable service workflow", "Order and table access", "Payment-ready operation"]
    },
    {
      type: "kiosk", shortLabel: "KIOSK", category: "Self-Service Kiosk", name: "PayMyDine K100", image: "/site-assets/hardware-device-20261004/kiosk.webp",
      body: "A customer-facing self-service kiosk for faster guest ordering and reduced queue pressure.",
      bullets: ["Customer self-ordering", "Reduced queue pressure", "Connected menu and order flow"]
    },
    {
      type: "kds", shortLabel: "KDS", category: "Kitchen Display System", name: "PayMyDine KD 100", image: "/site-assets/hardware-device-20261004/kds.webp",
      body: "A kitchen display system that replaces scattered paper tickets with a focused view of incoming orders and preparation status.",
      bullets: ["Live kitchen order queue", "Preparation status visibility", "Clear handoff to service"]
    },
    {
      type: "payment-terminal", shortLabel: "PAY", category: "Mini Payment Terminal", name: "PayMyDine Mini PT 100", image: "/hardware/smart-payment-terminal.webp",
      body: "A mini payment terminal for fast card and contactless payments at the counter or at the table.",
      bullets: ["Card and contactless payments", "Compact handheld format", "Fits the PayMyDine payment flow"]
    },
    {
      type: "table", shortLabel: "QR + PAY", category: "Table-side Display", name: "Table QR & Pay Display", image: "/site-assets/hardware-device-20261004/table-qr-pay-display.webp",
      body: "A compact device for each table that gives guests a clear QR entry point and supports table-side payment.",
      bullets: ["QR menu and ordering entry", "Table-side payment flow", "Always visible at the table"]
    },
    {
      type: "printer", shortLabel: "PRINT", category: "Receipts", name: "Printer", image: "/site-assets/hardware-device-20261004/printer.webp",
      body: "Reliable printing for customer receipts and operational order slips where paper is still part of the workflow.",
      bullets: ["Fast receipt printing", "Compact counter footprint", "Works alongside the POS setup"]
    },
    {
      type: "drawer", shortLabel: "CASH", category: "Cash handling", name: "Cash Drawer", image: "/site-assets/hardware-device-20261004/cash-drawer.webp",
      body: "A secure cash drawer for restaurants that still accept cash alongside card and digital payments.",
      bullets: ["Secure cash storage", "Counter-ready format", "Fits the cashier workflow"]
    }
  ],
  ecosystem: {
    eyebrow: 'One connected setup',
    title: 'Devices that work together.',
    body: 'Connect tables, checkout, kitchen and self-service.',
    steps: ['Table & guest', 'POS & payment', 'Kitchen & printing', 'Kiosk & growth']
  },
  options: {
    eyebrow: 'Flexible commercial options',
    title: 'Buy, lease or rent your devices.',
    body: 'Choose the commercial model that matches your budget, rollout plan and operating horizon.',
    items: [
      { title: 'Buy', body: 'Own the hardware outright and build a long-term setup around your restaurant.' },
      { title: 'Lease', body: 'Spread hardware cost over a longer period while keeping a predictable monthly structure.' },
      { title: 'Rent', body: 'Use a flexible rental model for shorter-term, seasonal or changing hardware requirements.' }
    ],
    note: 'Hardware availability, configuration and commercial terms can vary by market, restaurant setup and selected payment provider.'
  },
  finalCta: {
    eyebrow: 'Build your setup',
    title: 'Get a hardware setup for your restaurant.',
    body: 'Tell us your table count, service flow and payment needs.',
    button: 'Talk to Sales'
  }
};

export default function HardwarePage() {
  return <HardwareShowcase copy={copy} />;
}
