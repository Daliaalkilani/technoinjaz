// What each service shows on /services and at the top of its own page: a night scene
// from the project covers, plus one real capture (screenshot or photo) from documented
// work. Captions describe the capture only; the scenes are illustrations.

import type { Bi } from './servicesData';

export interface ShowcaseWork {
  label: Bi;
  /** Site path (/projects/…) or an https URL of a live platform. */
  href: string;
}

export interface ServiceShowcase {
  /** Two or three plain sentences for the services page. */
  pitch: Bi;
  /** Night scene behind the capture. Omitted when the capture itself fills the frame. */
  scene?: string;
  capture: { src: string; alt: Bi; caption: Bi; href: string; portrait?: boolean };
  work: ShowcaseWork[];
}

export const SERVICE_SHOWCASE: Record<string, ServiceShowcase> = {
  'website-design': {
    pitch: {
      ar: 'موقع يفهم منه الزائر ماذا تقدّم وكيف يطلبه، من جواله، وبالعربية والإنجليزية. نبني مواقع الشركات والمتاجر، والمنصات التي يدخلها موظفوك وعملاؤك بحسابات.',
      en: 'A site where visitors see what you offer and how to order it, from their phone, in Arabic and English. We build company sites, online stores, and platforms your staff and customers log in to.'
    },
    capture: {
      src: '/images/platforms/khazama-store.jpg',
      alt: { ar: 'صفحة المنتجات في متجر خزامة وفيها أصناف المعمول وأسعارها', en: 'Khazama store product page listing maamoul varieties and prices' },
      caption: { ar: 'متجر خزامة: يختار الزبون الصنف، ثم يضيفه إلى السلة أو يطلبه مباشرة', en: 'Khazama store: pick an item, then add it to the cart or order it directly' },
      href: 'https://khazama.pages.dev/'
    },
    work: [
      { label: { ar: 'موقع خبراء الكابلات في السعودية', en: 'CableXperts company site in Saudi Arabia' }, href: 'https://cablexperts.pages.dev/' },
      { label: { ar: 'منصة رفق لرعاية الحيوانات الأليفة', en: 'Rifq pet care platform' }, href: '/projects/rifq-pet-care-platform' }
    ]
  },
  'accounting-software': {
    pitch: {
      ar: 'الفواتير في برنامج، والمخزون في ملف Excel، والرواتب في دفتر ثالث؟ نجمعها في نظام واحد: تصدر الفاتورة فينقص المخزون ويُسجَّل القيد. ونصمم الفاتورة وفق متطلبات الفوترة الإلكترونية في السعودية.',
      en: 'Invoices in one program, stock in an Excel file, payroll in a third place? We bring them into one system: issue an invoice, and stock and ledger update with it. Invoices are designed around Saudi e-invoicing requirements.'
    },
    scene: '/images/projects/small-business-erp-ai-platform.jpg',
    capture: {
      src: '/images/projects/body/small-business-erp-ai-platform-2.webp',
      alt: { ar: 'بوابة العميل في منصة إدارة الشركات وفيها المشاريع والمبالغ المدفوعة والمتبقية', en: 'Client portal of the business management platform with projects and payment totals' },
      caption: { ar: 'منصة لإدارة الشركات الصغيرة: ست لوحات، لكل دور لوحته', en: 'Small business management platform: six dashboards, one per role' },
      href: '/projects/small-business-erp-ai-platform'
    },
    work: [{ label: { ar: 'نظام «حساب» للمحاسبة', en: 'Hisab accounting system' }, href: 'https://hisab-erp.pages.dev/login' }]
  },
  'mobile-app-development': {
    pitch: {
      ar: 'تطبيق واحد لأندرويد وآيفون، ومعه لوحة على الويب تدير منها الطلبات والمستخدمين. نجهّز حسابات المتاجر باسمك وننشر التطبيق عليها.',
      en: 'One app for Android and iPhone, with a web dashboard where you manage orders and users. We set up the store accounts in your name and publish the app there.'
    },
    scene: '/images/projects/dealak-real-estate-app.jpg',
    capture: {
      src: '/images/projects/body/dealak-real-estate-app-2.webp',
      alt: { ar: 'شاشة تفاصيل شقة للبيع في تطبيق DEALAK', en: 'Apartment details screen in the DEALAK app' },
      caption: { ar: 'تطبيق DEALAK العقاري: السعر والمساحة ومراسلة المالك في شاشة واحدة', en: 'DEALAK real estate app: price, area and owner chat on one screen' },
      href: '/projects/dealak-real-estate-app',
      portrait: true
    },
    work: [
      { label: { ar: 'تطبيق متجر متعدد البائعين', en: 'Multi-vendor shopping app' }, href: '/projects/multi-vendor-shopping-app-flutter' }
    ]
  },
  'custom-software': {
    pitch: {
      ar: 'تشرح لنا كيف يمشي الطلب في شركتك من أول ورقة إلى آخر توقيع، ونبني البرنامج على هذا المسار. ثم ندرّب كل قسم على الشاشات التي تخصه، ونترك له دليلاً يرجع إليه.',
      en: 'You show us how a request moves through your company, from the first paper to the last signature, and we build the software on that path. Then we train each department on its own screens and leave it a guide.'
    },
    scene: '/images/platforms/gov-services-automation.jpg',
    capture: {
      src: '/images/projects/body/traffic-reports-violations-system-2.webp',
      alt: { ar: 'لوحة إحصاءات المخالفات في نظام البلاغات المرورية', en: 'Violation statistics dashboard in the traffic reports system' },
      caption: { ar: 'نظام البلاغات والمخالفات المرورية: لوحة المتابعة', en: 'Traffic reports and violations system: the monitoring dashboard' },
      href: '/projects/traffic-reports-violations-system'
    },
    work: [
      { label: { ar: 'أتمتة الشكاوى والفواتير في الدوائر الحكومية', en: 'Complaints and bills automation for public offices' }, href: '/projects/gov-services-automation' },
      { label: { ar: 'إدارة رياض الأطفال', en: 'Kindergarten management' }, href: '/projects/kindergarten-management-system' }
    ]
  },
  'ai-solutions': {
    pitch: {
      ar: 'مساعد يرد على أسئلة عملائك المتكررة، أو كاميرا تسجّل الحضور وتنبّه عند الخطر، أو برنامج يقرأ الفواتير بدل إدخالها يدوياً. نبدأ بمهمة واحدة ونرى فائدتها قبل التوسع.',
      en: 'An assistant that answers your customers’ repeated questions, a camera that records attendance or raises an alert, or software that reads invoices instead of someone typing them in. We start with one task and check it helps before going further.'
    },
    scene: '/images/platforms/smart-attendance-antispoofing.jpg',
    capture: {
      src: '/images/projects/body/jewelry-store-theft-detection-camera-2.webp',
      alt: { ar: 'صورة من كاميرا النظام وعليها منطقة الدرج محددة بخط أحمر', en: 'Camera frame with the drawer zone outlined in red' },
      caption: { ar: 'كشف السرقة في محل مجوهرات: تنبيه عند دخول يد إلى المنطقة المحددة', en: 'Jewelry store theft detection: an alert when a hand enters the marked zone' },
      href: '/projects/jewelry-store-theft-detection-camera'
    },
    work: [
      { label: { ar: 'حضور بالوجه يكشف الصور المزيفة', en: 'Face attendance that rejects printed photos' }, href: '/projects/smart-attendance-antispoofing' },
      { label: { ar: 'متجر مع بوت لخدمة العملاء', en: 'Store with a support bot' }, href: '/projects/electrical-appliance-store-chatbot' }
    ]
  },
  'iot-embedded-systems': {
    pitch: {
      ar: 'حساس على الخزان أو الآلة، وقراءة تصلك على الجوال، وتنبيه عندما تخرج عن الحد. نصمم الدارة، ونبرمج المتحكم، ونبني لوحة المتابعة.',
      en: 'A sensor on the tank or the machine, a reading on your phone, and an alert when it goes out of range. We design the circuit, program the controller and build the monitoring dashboard.'
    },
    scene: '/images/projects/chemical-mixing-station-plc.png',
    capture: {
      src: '/images/projects/body/smart-sorting-robotic-arm-2.webp',
      alt: { ar: 'ذراع روبوتية تضع مكعباً أحمر في صندوقه بجانب السير الناقل', en: 'Robotic arm placing a red cube in its box beside the conveyor' },
      caption: { ar: 'ذراع تفرز القطع حسب اللون: صورة من تجربة النموذج', en: 'Arm sorting parts by color: photo from the prototype test' },
      href: '/projects/smart-sorting-robotic-arm'
    },
    work: [
      { label: { ar: 'محطة خلط سوائل بتحكم PLC', en: 'PLC liquid mixing station' }, href: '/projects/chemical-mixing-station-plc' },
      { label: { ar: 'قياس مستوى الماء في الخزان', en: 'Tank water level monitoring' }, href: '/projects/ultrasonic-water-level-monitoring-project' }
    ]
  }
};

/** Plain titles for the live platforms, keyed by liveUrl. */
export const PLATFORM_LABELS: Record<string, { title: Bi; text: Bi }> = {
  'https://khazama.pages.dev/': {
    title: { ar: 'متجر خزامة', en: 'Khazama store' },
    text: { ar: 'متجر معمول وفطائر، بسلة وزر للطلب المباشر.', en: 'A pastry store with a cart and a direct order button.' }
  },
  'https://dermocean.pages.dev/': {
    title: { ar: 'ديرم أوشن', en: 'Dermocean' },
    text: { ar: 'موقع لمنتجات العناية بالبشرة، يصفّيها الزائر حسب المشكلة.', en: 'A skincare site where visitors filter products by concern.' }
  },
  'https://cablexperts.pages.dev/': {
    title: { ar: 'خبراء الكابلات', en: 'CableXperts' },
    text: { ar: 'موقع شركة تفحص الكابلات وتصلح أعطالها في السعودية.', en: 'A site for a company that tests and repairs cables in Saudi Arabia.' }
  },
  'https://hisab-erp.pages.dev/login': {
    title: { ar: 'نظام حساب', en: 'Hisab' },
    text: { ar: 'نظام للمحاسبة وإدارة الأعمال يعمل من المتصفح.', en: 'Accounting and business management in the browser.' }
  },
  'https://projectforge-e3q.pages.dev/': {
    title: { ar: 'بروجكت فورج', en: 'ProjectForge' },
    text: { ar: 'منصة تقترح على الطالب مشروعاً يناسب مهاراته وترتّب خطته.', en: 'Suggests a project that fits a student’s skills and lays out the plan.' }
  },
  'https://circuit-lab-7jr.pages.dev/': {
    title: { ar: 'مختبر الدارات', en: 'Circuit Lab' },
    text: { ar: 'تجربة دارات Arduino في المتصفح قبل شراء القطع.', en: 'Try Arduino circuits in the browser before buying parts.' }
  }
};
