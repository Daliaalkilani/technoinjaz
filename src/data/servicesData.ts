// Techno Enjaz — service pages (single source of truth).
// Each service has its own indexable page at /services/<slug> (Arabic) and
// /en/services/<slug> (English). Copy targets Saudi Arabia and the Gulf: Saudi
// search wording ("جوال", "متجر إلكتروني", "الفوترة الإلكترونية") is used on purpose.

export type ServiceIcon = 'web' | 'accounting' | 'mobile' | 'custom' | 'ai' | 'iot';

export interface Bi {
  ar: string;
  en: string;
}

export interface ServiceFaq {
  q: Bi;
  a: Bi;
}

export interface ServiceItem {
  slug: string;
  icon: ServiceIcon;
  /** Short name used in cards, menus and breadcrumbs. */
  name: Bi;
  /** <title> (the site name is appended by the title template). */
  metaTitle: Bi;
  metaDescription: Bi;
  h1: Bi;
  lead: Bi;
  /** One-line card summary on the services hub. */
  summary: Bi;
  /** schema.org Service.serviceType */
  serviceType: Bi;
  /** What we build / deliver. */
  offers: { title: Bi; text: Bi }[];
  /** Who the service is for. */
  audiences: Bi[];
  faqs: ServiceFaq[];
  /** Slugs of related documented projects (/projects/<slug>). */
  relatedProjects: string[];
  /** liveUrl values from projectReelsData (live platforms shown as proof of work). */
  livePlatforms: string[];
  keywords: Bi;
}

/** Countries the office serves remotely (ISO 3166-1 alpha-2), Gulf first. */
export const SERVED_COUNTRIES = [
  { code: 'SA', ar: 'السعودية', en: 'Saudi Arabia' },
  { code: 'AE', ar: 'الإمارات', en: 'United Arab Emirates' },
  { code: 'KW', ar: 'الكويت', en: 'Kuwait' },
  { code: 'QA', ar: 'قطر', en: 'Qatar' },
  { code: 'BH', ar: 'البحرين', en: 'Bahrain' },
  { code: 'OM', ar: 'عُمان', en: 'Oman' },
  { code: 'JO', ar: 'الأردن', en: 'Jordan' },
  { code: 'SY', ar: 'سوريا', en: 'Syria' }
] as const;

/** Shared delivery process shown on every service page. */
export const SERVICE_PROCESS: { title: Bi; text: Bi }[] = [
  {
    title: { ar: 'جلسة تحليل مجانية', en: 'Free discovery call' },
    text: {
      ar: 'نجتمع معك عن بُعد (Zoom أو Google Meet أو واتساب) لفهم نشاطك وطريقة عملك الحالية والمشكلة التي تريد حلها.',
      en: 'A remote meeting (Zoom, Google Meet or WhatsApp) to understand your business, your current workflow and the problem to solve.'
    }
  },
  {
    title: { ar: 'عرض فني ومالي واضح', en: 'Clear technical & price proposal' },
    text: {
      ar: 'نرسل لك نطاق العمل والمراحل والمدة والتكلفة مكتوبة، قبل أي التزام منك.',
      en: 'You receive the scope, milestones, timeline and cost in writing before you commit to anything.'
    }
  },
  {
    title: { ar: 'تنفيذ على مراحل مع نسخ تجريبية', en: 'Milestone delivery with live previews' },
    text: {
      ar: 'تتابع التقدم أسبوعياً على رابط تجريبي حي، وتعدّل وتعلّق قبل الإطلاق.',
      en: 'You follow progress weekly on a live preview link and give feedback before launch.'
    }
  },
  {
    title: { ar: 'إطلاق وتدريب ودعم', en: 'Launch, training & support' },
    text: {
      ar: 'نطلق النظام على استضافة سريعة وآمنة، وندرّب فريقك على استخدامه، ونرافقك بالدعم الفني بعد التسليم.',
      en: 'We launch on fast, secure hosting, train your team to use the system, and stay with you for technical support after delivery.'
    }
  }
];

/** Why-us points shown on the hub and on each service page. */
export const WHY_US: { title: Bi; text: Bi }[] = [
  {
    title: { ar: 'أعمال حقيقية يمكنك تجربتها', en: 'Real work you can try' },
    text: {
      ar: 'منصات حية ومشاريع موثقة بالتقارير والفيديو، لا مجرد صور تصميم.',
      en: 'Live platforms and projects documented with reports and video, not just mock-ups.'
    }
  },
  {
    title: { ar: 'فريق عربي يفهم السوق الخليجي', en: 'An Arabic team that knows the Gulf market' },
    text: {
      ar: 'واجهات عربية أولاً، دعم كامل للغتين، والتزام بمتطلبات السوق السعودي مثل الفوترة الإلكترونية والريال السعودي.',
      en: 'Arabic-first interfaces, full bilingual support, and Saudi market requirements such as e-invoicing and SAR built in.'
    }
  },
  {
    title: { ar: 'تكلفة مناسبة وعمل عن بُعد', en: 'Competitive cost, fully remote' },
    text: {
      ar: 'نعمل عن بُعد مع عملائنا في السعودية والخليج، فتحصل على جودة عالية بتكلفة أقل من الوكالات التقليدية.',
      en: 'We work remotely with clients across Saudi Arabia and the Gulf, giving you high quality at a lower cost than traditional agencies.'
    }
  },
  {
    title: { ar: 'الكود والملكية لك', en: 'You own the code' },
    text: {
      ar: 'تستلم الكود المصدري وكامل الحقوق والتوثيق، ونبني على تقنيات حديثة قابلة للتوسع.',
      en: 'You receive the source code, full rights and documentation, built on modern, scalable technology.'
    }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'website-design',
    icon: 'web',
    name: { ar: 'تصميم وبرمجة المواقع', en: 'Website Design & Development' },
    metaTitle: {
      ar: 'تصميم مواقع إلكترونية احترافية في السعودية والخليج',
      en: 'Website Design & Development for Saudi Arabia and the Gulf'
    },
    metaDescription: {
      ar: 'تصميم مواقع إلكترونية وبرمجة متاجر إلكترونية للشركات في الرياض وجدة والدمام والخليج: موقع سريع متجاوب مع الجوال، عربي وإنجليزي، مهيأ لمحركات البحث. اطلب عرض سعر مجاني.',
      en: 'Website design and e-commerce development for companies in Riyadh, Jeddah and across the Gulf: fast, mobile-friendly, bilingual and SEO-ready websites. Get a free quote.'
    },
    h1: {
      ar: 'تصميم مواقع إلكترونية احترافية للشركات في السعودية والخليج',
      en: 'Professional Website Design for Companies in Saudi Arabia and the Gulf'
    },
    lead: {
      ar: 'نصمم ونبرمج مواقع إلكترونية ومتاجر إلكترونية سريعة وآمنة تعكس هوية شركتك، تعمل بسلاسة على الجوال، وتظهر في نتائج البحث لتجلب لك عملاء جدداً. من موقع تعريفي بسيط إلى منصة متكاملة بلوحة تحكم.',
      en: 'We design and build fast, secure websites and online stores that reflect your brand, work smoothly on mobile, and rank in search results to bring you new customers. From a simple company site to a full platform with an admin dashboard.'
    },
    summary: {
      ar: 'مواقع شركات ومتاجر إلكترونية ومنصات ويب سريعة، عربية وإنجليزية، مهيأة لمحركات البحث.',
      en: 'Company websites, online stores and web platforms: fast, bilingual and SEO-ready.'
    },
    serviceType: { ar: 'تصميم وتطوير مواقع الويب', en: 'Website design and development' },
    offers: [
      {
        title: { ar: 'مواقع الشركات التعريفية', en: 'Company websites' },
        text: {
          ar: 'موقع يعرض خدماتك وأعمالك ويحوّل الزوار إلى عملاء عبر نماذج تواصل وزر واتساب.',
          en: 'A site that presents your services and work and turns visitors into leads with contact forms and WhatsApp.'
        }
      },
      {
        title: { ar: 'تصميم متجر إلكتروني', en: 'Online store development' },
        text: {
          ar: 'متجر بسلة شراء وإدارة مخزون وربط مع بوابات الدفع المحلية مثل مدى وApple Pay وشركات الشحن.',
          en: 'A store with cart, inventory management and integration with local payment gateways such as mada and Apple Pay, plus shipping providers.'
        }
      },
      {
        title: { ar: 'منصات وأنظمة ويب', en: 'Web platforms & portals' },
        text: {
          ar: 'بوابات عملاء، أنظمة حجوزات، ولوحات تحكم مخصصة لإدارة بياناتك من أي مكان.',
          en: 'Customer portals, booking systems and custom dashboards to manage your data from anywhere.'
        }
      },
      {
        title: { ar: 'تهيئة لمحركات البحث (SEO)', en: 'Built-in SEO' },
        text: {
          ar: 'بنية تقنية صحيحة، سرعة عالية، بيانات منظمة، ونسخة عربية وإنجليزية ليظهر موقعك في جوجل.',
          en: 'Correct technical structure, high speed, structured data and Arabic and English versions so your site shows up on Google.'
        }
      },
      {
        title: { ar: 'تصميم متجاوب مع الجوال', en: 'Mobile-first design' },
        text: {
          ar: 'أغلب زوارك في الخليج يتصفحون من الجوال، لذلك نصمم للجوال أولاً ثم الحاسوب.',
          en: 'Most Gulf visitors browse on their phones, so we design for mobile first, then desktop.'
        }
      },
      {
        title: { ar: 'استضافة وصيانة', en: 'Hosting & maintenance' },
        text: {
          ar: 'نشر على بنية Cloudflare العالمية لسرعة تحميل عالية في السعودية والخليج، مع نسخ احتياطي وتحديثات.',
          en: 'Deployment on Cloudflare’s global network for fast loading in Saudi Arabia and the Gulf, with backups and updates.'
        }
      }
    ],
    audiences: [
      { ar: 'الشركات والمؤسسات التي تحتاج حضوراً رقمياً احترافياً', en: 'Companies that need a professional online presence' },
      { ar: 'أصحاب المتاجر الذين يريدون البيع أونلاين', en: 'Retailers who want to sell online' },
      { ar: 'العيادات والمكاتب الهندسية والقانونية ومراكز التدريب', en: 'Clinics, engineering and law offices, and training centres' },
      { ar: 'الشركات الناشئة التي تريد إطلاق منصة بسرعة', en: 'Start-ups that need to launch a platform quickly' }
    ],
    faqs: [
      {
        q: { ar: 'كم تكلفة تصميم موقع إلكتروني في السعودية؟', en: 'How much does a website cost in Saudi Arabia?' },
        a: {
          ar: 'تختلف التكلفة حسب عدد الصفحات والوظائف المطلوبة (متجر، حجوزات، لوحة تحكم، لغتان). نرسل لك عرض سعر مكتوباً ومفصلاً بعد جلسة تحليل مجانية، وغالباً تكون تكلفتنا أقل من الوكالات المحلية لأننا نعمل عن بُعد.',
          en: 'It depends on the number of pages and features (store, bookings, dashboard, two languages). We send a detailed written quote after a free discovery call, usually below local agency prices because we work remotely.'
        }
      },
      {
        q: { ar: 'كم يستغرق إنشاء موقع إلكتروني؟', en: 'How long does it take to build a website?' },
        a: {
          ar: 'الموقع التعريفي يحتاج عادة من أسبوعين إلى أربعة أسابيع، والمتجر الإلكتروني أو المنصة المخصصة من شهر إلى ثلاثة أشهر حسب الحجم.',
          en: 'A company website usually takes two to four weeks; an online store or custom platform takes one to three months depending on size.'
        }
      },
      {
        q: { ar: 'هل تعملون مع عملاء في الرياض وجدة رغم أنكم عن بُعد؟', en: 'Do you work with clients in Riyadh and Jeddah remotely?' },
        a: {
          ar: 'نعم، نعمل بالكامل عن بُعد مع عملاء في السعودية والخليج عبر الاجتماعات المرئية وواتساب، ونوفر رابطاً تجريبياً حياً لتتابع العمل أولاً بأول.',
          en: 'Yes. We work fully remotely with clients in Saudi Arabia and the Gulf through video calls and WhatsApp, with a live preview link so you can follow the work.'
        }
      },
      {
        q: { ar: 'هل يظهر موقعي في جوجل بعد الإطلاق؟', en: 'Will my website appear on Google after launch?' },
        a: {
          ar: 'نبني الموقع مهيأً لمحركات البحث من البداية ونربطه بـ Google Search Console. الظهور في الصفحة الأولى يحتاج وقتاً ومحتوى مستمراً، ونستطيع مساعدتك في خطة محتوى.',
          en: 'We build the site SEO-ready from day one and connect it to Google Search Console. Reaching page one takes time and ongoing content, and we can help with a content plan.'
        }
      }
    ],
    relatedProjects: ['projectforge-platform', 'rifq-pet-care-platform', 'investment-project-management', 'gov-services-automation'],
    livePlatforms: ['https://khazama.pages.dev/', 'https://dermocean.pages.dev/', 'https://cablexperts.pages.dev/'],
    keywords: {
      ar: 'تصميم مواقع، تصميم مواقع إلكترونية، إنشاء موقع إلكتروني، برمجة مواقع، تصميم متجر إلكتروني، شركة تصميم مواقع في الرياض، تصميم مواقع جدة',
      en: 'website design Saudi Arabia, web development Riyadh, e-commerce development, website design company Gulf'
    }
  },
  {
    slug: 'accounting-software',
    icon: 'accounting',
    name: { ar: 'برامج وأنظمة المحاسبة', en: 'Accounting Software & ERP' },
    metaTitle: {
      ar: 'برنامج محاسبة للشركات ونظام ERP مخصص متوافق مع الفوترة الإلكترونية',
      en: 'Custom Accounting Software & ERP with Saudi E-Invoicing Support'
    },
    metaDescription: {
      ar: 'تطوير برنامج محاسبة سحابي ونظام ERP مخصص لشركتك في السعودية والخليج: فواتير، مخزون، نقاط بيع، تقارير مالية، وضريبة القيمة المضافة، مع تصميم يراعي متطلبات الفوترة الإلكترونية.',
      en: 'Custom cloud accounting software and ERP for companies in Saudi Arabia and the Gulf: invoicing, inventory, point of sale, financial reports and VAT, designed around e-invoicing requirements.'
    },
    h1: {
      ar: 'تطوير برنامج محاسبة ونظام ERP مخصص لشركتك',
      en: 'Custom Accounting Software and ERP Built for Your Business'
    },
    lead: {
      ar: 'عندما لا تناسبك البرامج الجاهزة، نبني لك نظاماً محاسبياً سحابياً يطابق طريقة عمل شركتك: فواتير ومخزون ونقاط بيع وفروع متعددة وتقارير لحظية، مع دعم ضريبة القيمة المضافة والفوترة الإلكترونية في السعودية.',
      en: 'When off-the-shelf software doesn’t fit, we build a cloud accounting system that matches how your company works: invoicing, inventory, point of sale, multiple branches and real-time reports, with VAT and Saudi e-invoicing support.'
    },
    summary: {
      ar: 'نظام محاسبي سحابي مخصص: فواتير، مخزون، نقاط بيع، فروع، وتقارير، مع دعم الفوترة الإلكترونية.',
      en: 'Custom cloud accounting: invoicing, inventory, POS, branches and reports, with e-invoicing support.'
    },
    serviceType: { ar: 'تطوير برامج المحاسبة وأنظمة ERP', en: 'Accounting software and ERP development' },
    offers: [
      {
        title: { ar: 'الفواتير وضريبة القيمة المضافة', en: 'Invoicing & VAT' },
        text: {
          ar: 'فواتير ضريبية بالعربي والإنجليزي مع رمز QR، واحتساب ضريبة القيمة المضافة، وتصميم يراعي متطلبات هيئة الزكاة والضريبة والجمارك للفوترة الإلكترونية.',
          en: 'Bilingual tax invoices with QR codes, VAT calculation, and a design that follows ZATCA e-invoicing requirements.'
        }
      },
      {
        title: { ar: 'إدارة المخزون والمستودعات', en: 'Inventory & warehouses' },
        text: {
          ar: 'حركة الأصناف، الجرد، تنبيهات النقص، وتعدد المستودعات والفروع.',
          en: 'Item movements, stock-taking, low-stock alerts, and multiple warehouses and branches.'
        }
      },
      {
        title: { ar: 'نقاط البيع (POS)', en: 'Point of sale (POS)' },
        text: {
          ar: 'نقطة بيع سريعة تعمل على الحاسوب أو التابلت ومرتبطة مباشرة بالحسابات والمخزون.',
          en: 'A fast POS on desktop or tablet, linked directly to accounts and inventory.'
        }
      },
      {
        title: { ar: 'القيود والتقارير المالية', en: 'Ledger & financial reports' },
        text: {
          ar: 'دليل حسابات، قيود يومية، ميزان مراجعة، أرباح وخسائر، وتقارير لحظية لصاحب القرار.',
          en: 'Chart of accounts, journal entries, trial balance, profit & loss, and real-time reports for decision makers.'
        }
      },
      {
        title: { ar: 'صلاحيات وفروع متعددة', en: 'Roles & multiple branches' },
        text: {
          ar: 'صلاحيات دقيقة لكل موظف، وسجل كامل للعمليات، ومتابعة كل الفروع من لوحة واحدة.',
          en: 'Fine-grained permissions for each employee, a full audit log, and every branch in one dashboard.'
        }
      },
      {
        title: { ar: 'ربط وتكامل', en: 'Integrations' },
        text: {
          ar: 'ربط مع متجرك الإلكتروني أو أنظمة الموارد البشرية والرواتب أو أي نظام تستخدمه عبر واجهات برمجية.',
          en: 'Integration with your online store, HR and payroll, or any system you use, through APIs.'
        }
      }
    ],
    audiences: [
      { ar: 'الشركات التجارية ومحلات التجزئة والجملة', en: 'Trading companies, retail and wholesale' },
      { ar: 'المطاعم والمقاهي ذات الفروع المتعددة', en: 'Restaurants and cafés with several branches' },
      { ar: 'شركات المقاولات والخدمات التي تحتاج تقارير مشاريع', en: 'Contracting and service companies that need project reporting' },
      { ar: 'الشركات التي لم تجد برنامجاً جاهزاً يناسب طريقة عملها', en: 'Companies whose workflow no ready-made product fits' }
    ],
    faqs: [
      {
        q: { ar: 'هل البرنامج متوافق مع الفوترة الإلكترونية في السعودية؟', en: 'Does the software support Saudi e-invoicing?' },
        a: {
          ar: 'نصمم النظام وفق متطلبات هيئة الزكاة والضريبة والجمارك للفوترة الإلكترونية (فاتورة)، من صيغة الفاتورة ورمز QR إلى حفظ السجلات، ونحدد مرحلة الربط المطلوبة لمنشأتك في جلسة التحليل.',
          en: 'We design the system around ZATCA (Fatoora) e-invoicing requirements, from invoice format and QR code to record keeping, and confirm the integration phase your business needs during discovery.'
        }
      },
      {
        q: { ar: 'لماذا نظام مخصص بدل برنامج محاسبة جاهز؟', en: 'Why a custom system instead of ready-made software?' },
        a: {
          ar: 'البرامج الجاهزة ممتازة للأعمال القياسية، لكنها تفرض عليك طريقة عملها. النظام المخصص يطابق دورتك المستندية، ولا يحتاج اشتراكاً شهرياً لكل مستخدم، وتملك بياناته وكوده بالكامل.',
          en: 'Ready-made tools suit standard businesses but force their workflow on you. A custom system matches your document cycle, has no per-user monthly fee, and you fully own its data and code.'
        }
      },
      {
        q: { ar: 'هل يعمل النظام سحابياً من الجوال؟', en: 'Is the system cloud-based and usable on mobile?' },
        a: {
          ar: 'نعم، النظام يعمل من المتصفح على الحاسوب والجوال والتابلت، وبياناتك محفوظة سحابياً مع نسخ احتياطي تلقائي.',
          en: 'Yes. It runs in the browser on desktop, phone and tablet, with your data stored in the cloud and backed up automatically.'
        }
      },
      {
        q: { ar: 'هل تدرّبون المحاسبين والموظفين على النظام؟', en: 'Do you train accountants and staff on the system?' },
        a: {
          ar: 'نعم، التدريب جزء من التسليم: جلسات مباشرة لفريقك، وأدلة استخدام مصورة، ودعم فني بعد الإطلاق.',
          en: 'Yes. Training is part of delivery: live sessions for your team, illustrated user guides, and technical support after launch.'
        }
      }
    ],
    relatedProjects: ['investment-project-management', 'kindergarten-management-system', 'gov-services-automation'],
    livePlatforms: ['https://hisab-erp.pages.dev/login'],
    keywords: {
      ar: 'برنامج محاسبة، برنامج محاسبة للشركات، نظام محاسبي، نظام ERP، برنامج نقاط بيع، برنامج محاسبة متوافق مع الفوترة الإلكترونية، برنامج فواتير',
      en: 'accounting software Saudi Arabia, custom ERP, POS system, ZATCA e-invoicing software, cloud accounting'
    }
  },
  {
    slug: 'mobile-app-development',
    icon: 'mobile',
    name: { ar: 'برمجة تطبيقات الجوال', en: 'Mobile App Development' },
    metaTitle: {
      ar: 'برمجة تطبيقات الجوال iOS وأندرويد للشركات في السعودية والخليج',
      en: 'iOS & Android Mobile App Development for Saudi Arabia and the Gulf'
    },
    metaDescription: {
      ar: 'تصميم وبرمجة تطبيقات جوال احترافية لأندرويد وآيفون للشركات في السعودية والخليج: تطبيقات خدمات وحجوزات ومتاجر ولوحة تحكم، مع نشر على متجر Google Play وApp Store.',
      en: 'Professional Android and iPhone app design and development for companies in Saudi Arabia and the Gulf: service, booking and store apps with an admin dashboard, published to Google Play and the App Store.'
    },
    h1: {
      ar: 'برمجة تطبيقات جوال احترافية لأندرويد وآيفون',
      en: 'Professional Mobile App Development for Android and iPhone'
    },
    lead: {
      ar: 'نحوّل فكرتك أو خدمتك إلى تطبيق جوال سهل الاستخدام يعمل على أندرويد وآيفون، مع لوحة تحكم لإدارة المحتوى والطلبات، ونرافقك حتى نشر التطبيق على المتاجر.',
      en: 'We turn your idea or service into an easy-to-use mobile app for Android and iPhone, with an admin dashboard for content and orders, and stay with you until it is published on the stores.'
    },
    summary: {
      ar: 'تطبيقات أندرويد وآيفون بلوحة تحكم، من الفكرة حتى النشر على المتاجر.',
      en: 'Android and iPhone apps with a dashboard, from idea to store launch.'
    },
    serviceType: { ar: 'تطوير تطبيقات الجوال', en: 'Mobile application development' },
    offers: [
      {
        title: { ar: 'تطبيقات لأندرويد وآيفون معاً', en: 'One app for Android and iPhone' },
        text: {
          ar: 'نستخدم تقنيات متعددة المنصات مثل Flutter لتطبيق واحد يعمل على النظامين بتكلفة أقل.',
          en: 'Cross-platform technology such as Flutter gives you one app on both systems at a lower cost.'
        }
      },
      {
        title: { ar: 'تطبيقات الخدمات والحجوزات', en: 'Service & booking apps' },
        text: {
          ar: 'حجز مواعيد، طلب خدمات، تتبع الطلب، وإشعارات فورية للعملاء.',
          en: 'Appointment booking, service requests, order tracking and instant push notifications.'
        }
      },
      {
        title: { ar: 'تطبيقات المتاجر والتوصيل', en: 'Store & delivery apps' },
        text: {
          ar: 'متجر على الجوال مع سلة ودفع إلكتروني وتطبيق للمندوب ولوحة للإدارة.',
          en: 'A mobile store with cart and online payment, a courier app and an admin panel.'
        }
      },
      {
        title: { ar: 'تطبيقات داخلية للشركات', en: 'Internal business apps' },
        text: {
          ar: 'تطبيقات حضور وانصراف، متابعة مهام الموظفين الميدانيين، وتقارير المبيعات.',
          en: 'Attendance, field-staff task tracking and sales reporting apps.'
        }
      },
      {
        title: { ar: 'لوحة تحكم وواجهات برمجية', en: 'Admin dashboard & APIs' },
        text: {
          ar: 'لوحة ويب لإدارة المستخدمين والمحتوى والطلبات، وواجهات برمجية آمنة وسريعة.',
          en: 'A web dashboard for users, content and orders, with secure, fast APIs.'
        }
      },
      {
        title: { ar: 'النشر على المتاجر والتحديثات', en: 'Store publishing & updates' },
        text: {
          ar: 'نجهّز التطبيق للنشر على Google Play وApp Store ونتابع التحديثات والإصلاحات.',
          en: 'We prepare and publish the app on Google Play and the App Store and handle updates and fixes.'
        }
      }
    ],
    audiences: [
      { ar: 'الشركات التي تريد قناة مباشرة مع عملائها على الجوال', en: 'Companies that want a direct mobile channel to customers' },
      { ar: 'أصحاب المشاريع الناشئة بفكرة تطبيق', en: 'Founders with an app idea' },
      { ar: 'شركات الخدمات والتوصيل والحجوزات', en: 'Service, delivery and booking businesses' },
      { ar: 'الإدارات التي تحتاج تطبيقاً داخلياً لموظفيها', en: 'Teams that need an internal app for staff' }
    ],
    faqs: [
      {
        q: { ar: 'كم تكلفة برمجة تطبيق جوال؟', en: 'How much does a mobile app cost?' },
        a: {
          ar: 'تعتمد التكلفة على عدد الشاشات والوظائف ووجود لوحة تحكم ودفع إلكتروني. بعد جلسة التحليل نرسل لك عرضاً مفصلاً بالمراحل، ويمكن البدء بنسخة أولى (MVP) لتقليل التكلفة.',
          en: 'Cost depends on screens, features, the dashboard and online payment. After discovery we send a detailed, phased quote, and you can start with an MVP to reduce cost.'
        }
      },
      {
        q: { ar: 'هل التطبيق يعمل على آيفون وأندرويد؟', en: 'Will the app work on both iPhone and Android?' },
        a: {
          ar: 'نعم، نبني التطبيق بتقنية متعددة المنصات ليعمل على النظامين من كود واحد، مع واجهة عربية كاملة من اليمين لليسار.',
          en: 'Yes. We build it cross-platform so one codebase runs on both, with a full right-to-left Arabic interface.'
        }
      },
      {
        q: { ar: 'كم تستغرق برمجة التطبيق؟', en: 'How long does app development take?' },
        a: {
          ar: 'النسخة الأولى من تطبيق متوسط الحجم تحتاج عادة من شهرين إلى أربعة أشهر، وتتابع التقدم على نسخ تجريبية خلال التطوير.',
          en: 'A first version of a mid-sized app usually takes two to four months, and you test preview builds throughout.'
        }
      },
      {
        q: { ar: 'هل أملك الكود المصدري للتطبيق؟', en: 'Do I own the app’s source code?' },
        a: {
          ar: 'نعم، تستلم الكود المصدري وحسابات النشر باسمك وكامل حقوق التطبيق.',
          en: 'Yes. You receive the source code, store accounts in your name and full rights to the app.'
        }
      }
    ],
    relatedProjects: ['online-fitness-coach', 'student-university-guide-app', 'kindergarten-management-system', 'face-attendance-timer-app'],
    livePlatforms: [],
    keywords: {
      ar: 'برمجة تطبيقات، تصميم تطبيقات جوال، برمجة تطبيقات أندرويد وآيفون، شركة برمجة تطبيقات في السعودية، تطوير تطبيقات',
      en: 'mobile app development Saudi Arabia, iOS Android app development, app development company Riyadh, Flutter'
    }
  },
  {
    slug: 'custom-software',
    icon: 'custom',
    name: { ar: 'برمجيات مخصصة وتدريب الفرق', en: 'Custom Software & Team Training' },
    metaTitle: {
      ar: 'تطوير برامج خاصة للشركات وتدريب الموظفين عليها',
      en: 'Custom Business Software Development and Staff Training'
    },
    metaDescription: {
      ar: 'شركة برمجة تطوّر لك برنامجاً خاصاً بشركتك وتدرّب موظفيك عليه: أتمتة العمليات، أنظمة إدارة داخلية، وجلسات تدريب وأدلة استخدام ودعم مستمر للشركات في السعودية والخليج.',
      en: 'A software company that builds your own business system and trains your staff on it: process automation, internal management systems, training sessions, user guides and ongoing support for companies in Saudi Arabia and the Gulf.'
    },
    h1: {
      ar: 'برمجيات مخصصة لشركتك مع تدريب فريقك على استخدامها',
      en: 'Custom Software for Your Company, with Training for Your Team'
    },
    lead: {
      ar: 'نطوّر لك برنامجاً خاصاً بشركتك يطابق إجراءاتك تماماً بدل التكيّف مع برامج عامة، ثم ندرّب موظفيك عليه خطوة بخطوة حتى يعتمدوا عليه في عملهم اليومي. وإن كان لديك نظام قائم، نطوّره وندرّب فريقك عليه.',
      en: 'We build software made for your company that matches your procedures exactly instead of bending to generic tools, then train your staff on it step by step until they rely on it every day. If you already have a system, we can extend it and train your team on it.'
    },
    summary: {
      ar: 'برنامج خاص بشركتك يطابق إجراءاتك، مع تدريب الموظفين وأدلة استخدام ودعم مستمر.',
      en: 'Software built around your procedures, with staff training, user guides and ongoing support.'
    },
    serviceType: { ar: 'تطوير البرمجيات المخصصة والتدريب', en: 'Custom software development and training' },
    offers: [
      {
        title: { ar: 'تحليل الإجراءات وأتمتتها', en: 'Process analysis & automation' },
        text: {
          ar: 'ندرس دورة العمل في شركتك ونحوّل الأوراق وملفات Excel والمهام المتكررة إلى نظام آلي.',
          en: 'We study your workflow and turn paperwork, Excel sheets and repetitive tasks into an automated system.'
        }
      },
      {
        title: { ar: 'أنظمة إدارة داخلية', en: 'Internal management systems' },
        text: {
          ar: 'أنظمة موارد بشرية، إدارة مشاريع، متابعة طلبات العملاء (CRM)، وأرشفة إلكترونية.',
          en: 'HR systems, project management, customer request tracking (CRM) and electronic archiving.'
        }
      },
      {
        title: { ar: 'تدريب الموظفين على النظام', en: 'Staff training on the system' },
        text: {
          ar: 'جلسات تدريب مباشرة عن بُعد لكل قسم حسب دوره، مع تمارين على بيانات حقيقية من عملك.',
          en: 'Live remote training sessions for each department by role, with exercises on real data from your business.'
        }
      },
      {
        title: { ar: 'أدلة استخدام وفيديوهات', en: 'User guides & videos' },
        text: {
          ar: 'دليل مكتوب ومصور وفيديوهات قصيرة لكل عملية، ليتعلم الموظف الجديد بنفسه.',
          en: 'Written, illustrated guides and short videos for every task, so new hires can learn on their own.'
        }
      },
      {
        title: { ar: 'تطوير الأنظمة القائمة', en: 'Extending existing systems' },
        text: {
          ar: 'نضيف مزايا لنظامك الحالي، أو نربطه بأنظمة أخرى، أو ننقل بياناته إلى منصة حديثة.',
          en: 'We add features to your current system, connect it to others, or migrate its data to a modern platform.'
        }
      },
      {
        title: { ar: 'دعم فني مستمر', en: 'Ongoing support' },
        text: {
          ar: 'عقد دعم وصيانة يضمن استمرار النظام وتحديثه مع نمو شركتك.',
          en: 'A support and maintenance plan that keeps the system running and growing with your company.'
        }
      }
    ],
    audiences: [
      { ar: 'الشركات التي تدير عملها على Excel والأوراق', en: 'Companies running on Excel and paperwork' },
      { ar: 'الإدارات التي اشترت نظاماً ولم يعتمده الموظفون', en: 'Teams that bought a system their staff never adopted' },
      { ar: 'الشركات ذات الإجراءات الخاصة التي لا تناسبها البرامج الجاهزة', en: 'Companies with special procedures no packaged software fits' },
      { ar: 'المؤسسات التي تحتاج تدريباً تقنياً لفرقها', en: 'Organisations that need technical training for their teams' }
    ],
    faqs: [
      {
        q: { ar: 'هل تبرمجون برنامجاً خاصاً بشركتي وتعلّمون الموظفين عليه؟', en: 'Can you build software for my company and teach my staff to use it?' },
        a: {
          ar: 'نعم، هذه خدمتنا الأساسية: نحلل إجراءاتك، نبني البرنامج عليها، ثم ندرّب كل قسم على استخدامه بجلسات مباشرة وأدلة مكتوبة، ونبقى معك بالدعم بعد التسليم.',
          en: 'Yes, that is our core service: we analyse your procedures, build the software around them, then train each department with live sessions and written guides, and support you after delivery.'
        }
      },
      {
        q: { ar: 'كيف يتم التدريب إذا كنتم تعملون عن بُعد؟', en: 'How does training work remotely?' },
        a: {
          ar: 'عبر جلسات مرئية مباشرة مسجلة يمكن الرجوع لها، مقسمة حسب أدوار الموظفين، مع بيئة تجريبية يتدربون عليها قبل العمل على البيانات الحقيقية.',
          en: 'Through recorded live video sessions split by staff role, plus a sandbox environment to practise in before working with real data.'
        }
      },
      {
        q: { ar: 'لدينا نظام قديم، هل يمكنكم تطويره؟', en: 'We have an old system. Can you improve it?' },
        a: {
          ar: 'نعم، نراجع النظام الحالي ونقترح إما تطويره أو نقل بياناته إلى نظام جديد، حسب الأوفر والأكثر أماناً لك.',
          en: 'Yes. We review the current system and recommend either extending it or migrating its data to a new one, whichever is safer and more cost-effective for you.'
        }
      },
      {
        q: { ar: 'ما التقنيات التي تستخدمونها؟', en: 'What technologies do you use?' },
        a: {
          ar: 'تقنيات حديثة ومنتشرة مثل React وNext.js وLaravel وNode.js وقواعد بيانات SQL، مع استضافة سحابية آمنة، ليسهل على أي فريق تطوير النظام مستقبلاً.',
          en: 'Modern, widely used technology such as React, Next.js, Laravel, Node.js and SQL databases on secure cloud hosting, so any team can maintain the system in future.'
        }
      }
    ],
    relatedProjects: ['projectforge-platform', 'investment-project-management', 'employee-presence-tracking', 'electronic-voting-system-laravel'],
    livePlatforms: ['https://projectforge-e3q.pages.dev/', 'https://hisab-erp.pages.dev/login'],
    keywords: {
      ar: 'برمجيات مخصصة، تطوير برنامج خاص للشركات، شركة برمجة في السعودية، تدريب الموظفين على النظام، أتمتة الأعمال، نظام إدارة داخلي',
      en: 'custom software development Saudi Arabia, bespoke business software, staff software training, business process automation'
    }
  },
  {
    slug: 'ai-solutions',
    icon: 'ai',
    name: { ar: 'حلول الذكاء الاصطناعي', en: 'AI Solutions' },
    metaTitle: {
      ar: 'حلول الذكاء الاصطناعي للشركات: شات بوت ورؤية حاسوبية وأتمتة',
      en: 'AI Solutions for Businesses: Chatbots, Computer Vision & Automation'
    },
    metaDescription: {
      ar: 'حلول ذكاء اصطناعي للشركات في السعودية والخليج: شات بوت واتساب يرد على عملائك، رؤية حاسوبية للمراقبة والحضور، وتحليل البيانات وأتمتة المهام بالذكاء الاصطناعي.',
      en: 'AI solutions for companies in Saudi Arabia and the Gulf: WhatsApp chatbots that answer customers, computer vision for monitoring and attendance, data analysis and AI task automation.'
    },
    h1: {
      ar: 'حلول الذكاء الاصطناعي للشركات في السعودية والخليج',
      en: 'AI Solutions for Companies in Saudi Arabia and the Gulf'
    },
    lead: {
      ar: 'نطبّق الذكاء الاصطناعي على مشكلات عملك الحقيقية: مساعد ذكي يرد على عملائك بالعربية على مدار الساعة، كاميرات تفهم ما تراه، وأنظمة تحلل بياناتك وتختصر ساعات العمل اليدوي.',
      en: 'We apply AI to real business problems: a smart assistant that answers customers in Arabic around the clock, cameras that understand what they see, and systems that analyse your data and save hours of manual work.'
    },
    summary: {
      ar: 'شات بوت عربي، رؤية حاسوبية، وأتمتة بالذكاء الاصطناعي مبنية على مشاريع منفذة فعلياً.',
      en: 'Arabic chatbots, computer vision and AI automation, based on projects we have actually delivered.'
    },
    serviceType: { ar: 'حلول وأنظمة الذكاء الاصطناعي', en: 'Artificial intelligence solutions' },
    offers: [
      {
        title: { ar: 'شات بوت واتساب والموقع', en: 'WhatsApp & website chatbots' },
        text: {
          ar: 'مساعد ذكي يفهم اللهجة الخليجية، يجيب عن الأسئلة، ويستقبل الطلبات والحجوزات تلقائياً.',
          en: 'An assistant that understands Gulf Arabic, answers questions and takes orders and bookings automatically.'
        }
      },
      {
        title: { ar: 'الرؤية الحاسوبية', en: 'Computer vision' },
        text: {
          ar: 'حضور بالتعرف على الوجه، مراقبة السلامة، عدّ الأشخاص والمنتجات، وكشف المخالفات من الكاميرات.',
          en: 'Face-recognition attendance, safety monitoring, people and product counting, and violation detection from cameras.'
        }
      },
      {
        title: { ar: 'أتمتة المهام بالذكاء الاصطناعي', en: 'AI task automation' },
        text: {
          ar: 'استخراج البيانات من الفواتير والمستندات، تلخيص التقارير، وتصنيف الطلبات والرسائل.',
          en: 'Extracting data from invoices and documents, summarising reports, and classifying requests and messages.'
        }
      },
      {
        title: { ar: 'تحليل البيانات والتنبؤ', en: 'Data analysis & forecasting' },
        text: {
          ar: 'لوحات تحليل ونماذج تتنبأ بالمبيعات والطلب وتكشف الأنماط في بياناتك.',
          en: 'Dashboards and models that forecast sales and demand and reveal patterns in your data.'
        }
      },
      {
        title: { ar: 'ربط نماذج الذكاء الاصطناعي بأنظمتك', en: 'AI integration with your systems' },
        text: {
          ar: 'دمج نماذج اللغة الحديثة مع نظامك أو موقعك أو قاعدة معرفتك الداخلية بشكل آمن.',
          en: 'Securely connecting modern language models to your system, website or internal knowledge base.'
        }
      },
      {
        title: { ar: 'استشارات وتدريب', en: 'Consulting & training' },
        text: {
          ar: 'نحدد معك أين يفيد الذكاء الاصطناعي فعلاً في شركتك وندرّب فريقك على أدواته.',
          en: 'We help you find where AI genuinely pays off in your company and train your team on the tools.'
        }
      }
    ],
    audiences: [
      { ar: 'الشركات التي تستقبل رسائل عملاء كثيرة يومياً', en: 'Companies handling many customer messages a day' },
      { ar: 'المصانع والمستودعات والمواقع التي تحتاج مراقبة ذكية', en: 'Factories, warehouses and sites that need smart monitoring' },
      { ar: 'الإدارات التي تقضي وقتاً طويلاً في إدخال البيانات', en: 'Teams spending hours on data entry' },
      { ar: 'الجهات التعليمية والصحية التي تريد حلولاً ذكية', en: 'Education and healthcare organisations seeking smart solutions' }
    ],
    faqs: [
      {
        q: { ar: 'هل يفهم الشات بوت اللهجة السعودية والخليجية؟', en: 'Does the chatbot understand Saudi and Gulf Arabic?' },
        a: {
          ar: 'نعم، نبني المساعد على نماذج لغوية حديثة تفهم العربية الفصحى واللهجات الخليجية، وندرّبه على معلومات شركتك وخدماتك وأسعارك.',
          en: 'Yes. We build it on modern language models that understand Modern Standard and Gulf Arabic, and feed it your company’s information, services and prices.'
        }
      },
      {
        q: { ar: 'هل الذكاء الاصطناعي مكلف للشركات الصغيرة؟', en: 'Is AI expensive for small businesses?' },
        a: {
          ar: 'ليس بالضرورة. كثير من الحلول مثل شات بوت واتساب أو استخراج بيانات الفواتير تبدأ بتكلفة معقولة وتوفر وقت موظف كامل أحياناً.',
          en: 'Not necessarily. Many solutions, such as a WhatsApp bot or invoice data extraction, start at a reasonable cost and can save a full employee’s time.'
        }
      },
      {
        q: { ar: 'هل بياناتنا آمنة عند استخدام الذكاء الاصطناعي؟', en: 'Is our data safe when using AI?' },
        a: {
          ar: 'نصمم الحل بحيث تبقى بياناتك الحساسة تحت سيطرتك، ونستخدم مزودين موثوقين أو نماذج تعمل على خوادمك عند الحاجة.',
          en: 'We design the solution so sensitive data stays under your control, using trusted providers or models on your own servers when needed.'
        }
      },
      {
        q: { ar: 'هل لديكم مشاريع ذكاء اصطناعي منفذة؟', en: 'Have you delivered AI projects before?' },
        a: {
          ar: 'نعم، نفّذنا عشرات المشاريع الموثقة في الرؤية الحاسوبية والتعرف على الوجه والتشخيص الطبي والشات بوت، ويمكنك تصفحها في صفحة المشاريع.',
          en: 'Yes. We have delivered dozens of documented projects in computer vision, face recognition, medical diagnosis and chatbots; you can browse them on our projects page.'
        }
      }
    ],
    relatedProjects: ['tech-support-chatbot-robot', 'smart-attendance-antispoofing', 'smart-security-surveillance-ai', 'code-analysis-assistant'],
    livePlatforms: [],
    keywords: {
      ar: 'حلول الذكاء الاصطناعي للشركات، شات بوت واتساب، رؤية حاسوبية، أتمتة بالذكاء الاصطناعي، نظام حضور بالتعرف على الوجه',
      en: 'AI solutions Saudi Arabia, Arabic chatbot, WhatsApp AI bot, computer vision, AI automation Gulf'
    }
  },
  {
    slug: 'iot-embedded-systems',
    icon: 'iot',
    name: { ar: 'إنترنت الأشياء والأنظمة المدمجة', en: 'IoT & Embedded Systems' },
    metaTitle: {
      ar: 'حلول إنترنت الأشياء والأنظمة المدمجة والأتمتة الصناعية',
      en: 'IoT, Embedded Systems and Industrial Automation Solutions'
    },
    metaDescription: {
      ar: 'تصميم حلول إنترنت الأشياء والأنظمة المدمجة والأتمتة للمصانع والمزارع والمباني في السعودية والخليج: حساسات ومراقبة عن بُعد ولوحات تحكم سحابية وبرمجة PLC.',
      en: 'IoT, embedded systems and automation for factories, farms and buildings in Saudi Arabia and the Gulf: sensors, remote monitoring, cloud dashboards and PLC programming.'
    },
    h1: {
      ar: 'حلول إنترنت الأشياء والأنظمة المدمجة للمصانع والمباني',
      en: 'IoT and Embedded Systems for Factories and Buildings'
    },
    lead: {
      ar: 'نربط أجهزتك ومعداتك بالإنترنت لتراقبها وتتحكم بها من الجوال: حساسات وقراءات لحظية وتنبيهات وتقارير، من النموذج الأولي إلى التشغيل الفعلي.',
      en: 'We connect your devices and equipment to the internet so you can monitor and control them from your phone: sensors, live readings, alerts and reports, from prototype to production.'
    },
    summary: {
      ar: 'حساسات ومراقبة عن بُعد ولوحات تحكم سحابية وأتمتة صناعية وبرمجة PLC.',
      en: 'Sensors, remote monitoring, cloud dashboards, industrial automation and PLC programming.'
    },
    serviceType: { ar: 'حلول إنترنت الأشياء والأنظمة المدمجة', en: 'IoT and embedded systems' },
    offers: [
      {
        title: { ar: 'المراقبة عن بُعد', en: 'Remote monitoring' },
        text: {
          ar: 'قراءة الحرارة والرطوبة ومستوى الخزانات والطاقة لحظياً مع تنبيهات على الجوال.',
          en: 'Live temperature, humidity, tank level and energy readings with phone alerts.'
        }
      },
      {
        title: { ar: 'الأتمتة الصناعية وPLC', en: 'Industrial automation & PLC' },
        text: {
          ar: 'برمجة وحدات التحكم المنطقي وخطوط الإنتاج ومحطات الخلط والتعبئة.',
          en: 'Programming PLCs, production lines, and mixing and filling stations.'
        }
      },
      {
        title: { ar: 'تصميم الأجهزة الذكية', en: 'Smart device design' },
        text: {
          ar: 'تصميم الدارات والبرمجيات المدمجة على ESP32 وArduino وRaspberry Pi لمنتجك.',
          en: 'Circuit and firmware design on ESP32, Arduino and Raspberry Pi for your product.'
        }
      },
      {
        title: { ar: 'لوحات تحكم سحابية', en: 'Cloud dashboards' },
        text: {
          ar: 'منصة ويب وتطبيق جوال لعرض البيانات والتحكم بالأجهزة وحفظ السجلات.',
          en: 'A web platform and mobile app to view data, control devices and keep history.'
        }
      },
      {
        title: { ar: 'الروبوتات والنماذج الأولية', en: 'Robotics & prototypes' },
        text: {
          ar: 'نماذج روبوتية وأنظمة ميكاترونيكس للتجربة والعرض والإنتاج.',
          en: 'Robotic prototypes and mechatronic systems for testing, demos and production.'
        }
      },
      {
        title: { ar: 'التدريب التقني', en: 'Technical training' },
        text: {
          ar: 'تدريب فرق الصيانة والمهندسين على الأنظمة المركّبة وطريقة تشغيلها.',
          en: 'Training maintenance teams and engineers on installed systems and their operation.'
        }
      }
    ],
    audiences: [
      { ar: 'المصانع وخطوط الإنتاج', en: 'Factories and production lines' },
      { ar: 'المزارع والبيوت المحمية وأنظمة الري', en: 'Farms, greenhouses and irrigation' },
      { ar: 'إدارة المباني والمستودعات', en: 'Building and warehouse management' },
      { ar: 'الشركات التي تطور منتجاً ذكياً', en: 'Companies developing a smart product' }
    ],
    faqs: [
      {
        q: { ar: 'هل تنفذون مشاريع إنترنت الأشياء في السعودية عن بُعد؟', en: 'Do you deliver IoT projects in Saudi Arabia remotely?' },
        a: {
          ar: 'نصمم ونبرمج النظام والمنصة السحابية عن بُعد، ونجهّز الأجهزة مبرمجة وموثقة، وننسق التركيب مع فريقك أو فني محلي مع متابعة مباشرة منا.',
          en: 'We design and program the system and cloud platform remotely, ship devices pre-programmed and documented, and coordinate installation with your team or a local technician under our live guidance.'
        }
      },
      {
        q: { ar: 'هل يمكن ربط أجهزتنا الحالية بالنظام؟', en: 'Can our existing equipment connect to the system?' },
        a: {
          ar: 'في أغلب الحالات نعم، عبر حساسات إضافية أو بروتوكولات صناعية مثل Modbus وMQTT دون استبدال المعدات.',
          en: 'In most cases yes, through extra sensors or industrial protocols such as Modbus and MQTT, without replacing equipment.'
        }
      },
      {
        q: { ar: 'هل نبدأ بنموذج أولي؟', en: 'Can we start with a prototype?' },
        a: {
          ar: 'نعم، ننصح بنموذج أولي صغير لإثبات الفكرة، ثم التوسع بعد نجاحه.',
          en: 'Yes. We recommend a small proof-of-concept prototype first, then scaling once it proves itself.'
        }
      }
    ],
    relatedProjects: ['ultrasonic-water-level-monitoring-project', 'chemical-mixing-station-plc', 'short-range-delivery-robot', 'remote-controlled-ground-robot'],
    livePlatforms: ['https://circuit-lab-7jr.pages.dev/'],
    keywords: {
      ar: 'إنترنت الأشياء، حلول إنترنت الأشياء في السعودية، أنظمة مدمجة، أتمتة صناعية، برمجة PLC، مراقبة عن بعد',
      en: 'IoT solutions Saudi Arabia, embedded systems, industrial automation, PLC programming, remote monitoring'
    }
  }
];

export const getServiceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Hub page FAQs (company-level questions Gulf clients ask). */
export const SERVICES_HUB_FAQS: ServiceFaq[] = [
  {
    q: { ar: 'هل تعملون مع شركات في السعودية والخليج؟', en: 'Do you work with companies in Saudi Arabia and the Gulf?' },
    a: {
      ar: 'نعم، نعمل عن بُعد مع شركات في السعودية والخليج عبر الاجتماعات المرئية وواتساب مع روابط تجريبية حية لكل مرحلة، ومن أعمالنا بوابة «كابلات السعودية». مقر فريقنا في حماة، سوريا.',
      en: 'Yes. We work remotely with companies in Saudi Arabia and the Gulf through video calls and WhatsApp, with live preview links at every stage; our work includes the CableXperts portal for a Saudi client. Our team is based in Hama, Syria.'
    }
  },
  {
    q: { ar: 'كيف أحصل على عرض سعر؟', en: 'How do I get a quote?' },
    a: {
      ar: 'راسلنا عبر نموذج التواصل أو واتساب واشرح فكرتك باختصار، فنرتب جلسة تحليل مجانية ثم نرسل عرضاً فنياً ومالياً مكتوباً.',
      en: 'Message us through the contact form or WhatsApp with a short description; we arrange a free discovery call, then send a written technical and price proposal.'
    }
  },
  {
    q: { ar: 'كيف يتم الدفع؟', en: 'How does payment work?' },
    a: {
      ar: 'نتفق معك عادةً على تقسيم المبلغ حسب مراحل المشروع، فتدفع كل دفعة بعد استلام المرحلة ومراجعتها.',
      en: 'We usually agree to split payment across project milestones, so each instalment follows delivery and review of a stage.'
    }
  },
  {
    q: { ar: 'هل تقدمون دعماً بعد التسليم؟', en: 'Do you offer support after delivery?' },
    a: {
      ar: 'نعم، نرافقك بالدعم الفني بعد الإطلاق، ويمكن الاتفاق على عقد صيانة ودعم مستمر.',
      en: 'Yes. We stay with you for technical support after launch, and ongoing maintenance plans are available.'
    }
  }
];
