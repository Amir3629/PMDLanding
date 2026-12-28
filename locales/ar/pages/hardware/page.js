import HardwareShowcase from '@/components/HardwareShowcase';

export const metadata = {
  title: 'أجهزة نقاط البيع والدفع للمطاعم',
  description: 'استكشف أجهزة PayMyDine: Pro D100 وPro D200 وMini D200 لنقاط البيع المكتبية، وPro HT 100 المحمول، وK100 للخدمة الذاتية، وKD 100 لشاشة المطبخ، وMini PT 100 للدفع، بالإضافة إلى شاشة QR للطاولة والطابعة ودرج النقد.'
};

const copy = {
  contactHref: '/ar/contact',
  hero: {
    eyebrow: 'أجهزة PayMyDine',
    title: 'أجهزة مطاعم جاهزة للخدمة.',
    intro: 'اختر من أجهزة PayMyDine Pro D100 وPro D200 وMini D200 المكتبية، والجهاز المحمول Pro HT 100، وكشك K100، وشاشة المطبخ KD 100، وطرفية الدفع Mini PT 100.',
    primaryCta: 'خطط لإعداد الأجهزة',
    secondaryCta: 'استكشف الأجهزة',
    meta: ['شراء', 'تأجير تمويلي', 'إيجار', 'منظومة واحدة مترابطة']
  },
  productsEyebrow: 'مجموعة الأجهزة',
  productsTitle: 'من الطاولة إلى المطبخ، لكل جهاز وظيفة واضحة.',
  productsIntro: 'اختر الأجهزة التي يحتاجها مطعمك اليوم ووسع الإعداد مع نمو نموذج الخدمة.',
  productCta: 'اسأل عن هذا الجهاز',
  products: [
    {
      type: "cashier", shortLabel: "POS", category: "نقطة بيع مكتبية بشاشة واحدة", name: "PayMyDine Pro D100", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "نقطة بيع مكتبية بشاشة واحدة تجمع الطلبات والطاولات والدفع في محطة عمل واضحة للخدمة اليومية.",
      bullets: ["محطة كاشير بشاشة واحدة", "الطلبات والطاولات والدفع في مكان واحد", "متصل بإعداد PayMyDine"]
    },
    {
      type: "payment", shortLabel: "PAY", category: "نقطة بيع مكتبية بشاشتين", name: "PayMyDine Pro D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos.webp",
      body: "نقطة بيع مكتبية بشاشتين مع شاشة للموظف وشاشة للعميل لتجربة دفع أكثر سلاسة.",
      bullets: ["إعداد كاشير بشاشتين", "شاشة للموظف وأخرى للعميل", "مصمم للخدمة اليومية"]
    },
    {
      type: "mini", shortLabel: "MINI", category: "نقطة بيع مكتبية مصغرة بشاشتين", name: "PayMyDine Mini D200", image: "/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp",
      body: "نقطة بيع مكتبية مصغرة بشاشتين للمساحات الصغيرة ومحطات الكاشير المزدحمة.",
      bullets: ["حجم مدمج", "إعداد بشاشتين", "متصل بإعداد PayMyDine"]
    },
    {
      type: "mobile", shortLabel: "MOBILE", category: "نقطة بيع محمولة باليد", name: "PayMyDine Pro HT 100", image: "/site-assets/hardware-device-20261004/mobile-pos-terminal.webp",
      body: "جهاز محمول لأخذ الطلبات ومراجعة الطاولات وإتمام الدفع مباشرة داخل صالة المطعم.",
      bullets: ["مسار خدمة متنقل", "وصول إلى الطلبات والطاولات", "جاهز للدفع"]
    },
    {
      type: "kiosk", shortLabel: "KIOSK", category: "كشك الخدمة الذاتية", name: "PayMyDine K100", image: "/site-assets/hardware-device-20261004/kiosk.webp",
      body: "شاشة طلب موجهة للعميل للمطاعم التي تريد توفير مسار طلب ذاتي أسرع.",
      bullets: ["طلب ذاتي للعميل", "تقليل ضغط الطوابير", "قائمة وطلبات مترابطة"]
    },
    {
      type: "kds", shortLabel: "KDS", category: "نظام شاشة المطبخ", name: "PayMyDine KD 100", image: "/site-assets/hardware-device-20261004/kds.webp",
      body: "شاشة مطبخ تعرض الطلبات الواردة وحالة التحضير بوضوح بدلاً من الاعتماد على تذاكر ورقية متفرقة.",
      bullets: ["قائمة طلبات مطبخ مباشرة", "وضوح حالة التحضير", "تسليم أوضح لفريق الخدمة"]
    },
    {
      type: "payment-terminal", shortLabel: "PAY", category: "طرفية دفع مصغرة", name: "PayMyDine Mini PT 100", image: "/hardware/smart-payment-terminal.webp",
      body: "طرفية دفع مصغرة للمدفوعات السريعة بالبطاقة واللمس عند الكاشير أو على الطاولة.",
      bullets: ["مدفوعات البطاقة واللمس", "تصميم محمول ومدمج", "يتوافق مع مسار الدفع في PayMyDine"]
    },
    {
      type: "table", shortLabel: "QR + PAY", category: "شاشة الطاولة", name: "Table QR & Pay Display", image: "/site-assets/hardware-device-20261004/table-qr-pay-display.webp",
      body: "جهاز صغير لكل طاولة يمنح الضيف نقطة وصول واضحة عبر QR ويدعم الدفع مباشرة من الطاولة.",
      bullets: ["دخول إلى القائمة والطلب عبر QR", "دفع على الطاولة", "وصول واضح ودائم للضيف"]
    },
    {
      type: "printer", shortLabel: "PRINT", category: "الإيصالات", name: "Printer", image: "/site-assets/hardware-device-20261004/printer.webp",
      body: "طباعة موثوقة لإيصالات العملاء وقسائم التشغيل حيث لا يزال الورق جزءاً من سير العمل.",
      bullets: ["طباعة سريعة", "حجم مناسب للكاشير", "تعمل مع إعداد نقطة البيع"]
    },
    {
      type: "drawer", shortLabel: "CASH", category: "النقد", name: "Cash Drawer", image: "/site-assets/hardware-device-20261004/cash-drawer.webp",
      body: "درج آمن للمطاعم التي تقبل النقد إلى جانب المدفوعات بالبطاقة والوسائل الرقمية.",
      bullets: ["حفظ آمن للنقد", "مناسب لمنطقة الكاشير", "يندمج مع سير الدفع"]
    }
  ],
  ecosystem: {
    eyebrow: 'إعداد مترابط',
    title: 'أجهزة تعمل كنظام مطعم واحد.',
    body: 'اربط رحلة الطاولة والكاشير والدفع والمطبخ والخدمة الذاتية ببيئة تشغيل PayMyDine نفسها.',
    steps: ['الطاولة والضيف', 'نقطة البيع والدفع', 'المطبخ والطباعة', 'الكشك والنمو']
  },
  options: {
    eyebrow: 'خيارات تجارية مرنة',
    title: 'اشترِ أو موّل أو استأجر الإعداد المناسب لمطعمك.',
    body: 'اختر النموذج التجاري الذي يناسب ميزانيتك وخطة الإطلاق ومدة الاستخدام.',
    items: [
      { title: 'شراء', body: 'امتلك الأجهزة بالكامل وابنِ إعداداً طويل الأجل حول احتياجات مطعمك.' },
      { title: 'تأجير تمويلي', body: 'وزع تكلفة الأجهزة على فترة أطول ضمن هيكل شهري أكثر قابلية للتوقع.' },
      { title: 'إيجار', body: 'استخدم نموذجاً أكثر مرونة للاحتياجات القصيرة أو الموسمية أو المتغيرة.' }
    ],
    note: 'قد تختلف الأجهزة المتاحة والتكوين والشروط التجارية حسب السوق وإعداد المطعم ومزود الدفع المختار.'
  },
  finalCta: {
    eyebrow: 'ابنِ إعدادك',
    title: 'أخبرنا كيف يخدم مطعمك ضيوفه وسنحدد الأجهزة حول هذا المسار.',
    body: 'شارك عدد الطاولات ونموذج الخدمة وإعداد الكاشير ومسار المطبخ واحتياجات الدفع، وسنحدد حزمة أجهزة عملية.',
    button: 'تحدث مع المبيعات'
  }
};

export default function HardwarePage() {
  return <HardwareShowcase copy={copy} />;
}
