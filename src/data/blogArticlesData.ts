
export interface BlogComment {
  id: string;
  author: string;
  avatar?: string;
  date: string;
  text: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  seoTitle: string;
  metaDescription: string;
  /** English SEO title/description for the /en copy (optional; falls back to titleEn / excerptEn). */
  seoTitleEn?: string;
  metaDescriptionEn?: string;
  category: string;
  categoryEn: string;
  categoryColor: string;
  image: string;
  publishDate: string;
  publishDateEn: string;
  publishedAt: string;
  modifiedAt?: string;
  readTime: string;
  readTimeEn: string;
  author: {
    id: string;
    name: string;
    nameEn: string;
    role: string;
    roleEn: string;
    avatar: string;
  };
  excerpt: string;
  excerptEn: string;
  content: string[];
  contentEn: string[];
  tags: string[];
  /** English hashtag chips — shown in English mode */
  tagsEn?: string[];
  initialLikes: number;
  initialComments: BlogComment[];
}

/** Every article is written by the founder — one source for the byline, listing cards and JSON-LD. */
export const ARTICLE_AUTHOR: BlogArticle['author'] = {
  id: 'abdulghani',
  name: 'م. عبد الغني الحمدي',
  nameEn: 'Eng. Abdalgani Alhamdi',
  role: 'المؤسس والمهندس الرئيسي في تكنو إنجاز',
  roleEn: 'Founder & Lead Engineer at Techno Enjaz',
  avatar: '/images/team/abdulghani.jpg'
};

export const blogArticlesData: BlogArticle[] = [
  {
    id: 'text-to-image-and-video-ai',
    slug: 'text-to-image-and-video-ai',
    title: 'تحويل النص إلى صورة وفيديو بالذكاء الاصطناعي: كيف يعمل وكيف تختار الأداة؟',
    titleEn: 'Text-to-Image and Text-to-Video AI: How It Works and How to Choose a Tool',
    seoTitle: 'تحويل النص إلى صورة وفيديو بالذكاء الاصطناعي: كيف يعمل؟',
    metaDescription: 'كيف يحوّل الذكاء الاصطناعي النص إلى صورة أو فيديو؟ شرح مبسط لنماذج الانتشار، وسبب صعوبة الفيديو، ومعايير التقييم، وجدول لاختيار الأداة المناسبة.',
    seoTitleEn: 'Text-to-Image and Text-to-Video AI: How It Works',
    metaDescriptionEn: 'How AI turns text into images and video: diffusion models in plain words, why video is harder, how quality is measured, and a table for choosing a tool.',
    category: 'الذكاء الاصطناعي التوليدي',
    categoryEn: 'Generative AI',
    categoryColor: '#8b5cf6',
    image: '/images/articles/text-to-image-and-video-ai-3.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '9 دقائق قراءة',
    readTimeEn: '9 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'تحويل النص إلى صورة أو فيديو هو توليد محتوى مرئي جديد من وصف مكتوب، ويعتمد غالباً على نماذج الانتشار التي تبدأ من ضجيج عشوائي وتزيله تدريجياً بتوجيه من النص.',
    excerptEn: 'Text-to-image and text-to-video AI creates new visuals from a written description, usually with diffusion models that start from random noise and remove it step by step under the guidance of the text.',
    content: [
      'تحويل النص إلى صورة أو فيديو هو توليد محتوى مرئي جديد من وصف مكتوب، ويعتمد غالباً على نماذج الانتشار التي تبدأ من ضجيج عشوائي وتزيله تدريجياً بتوجيه من النص.'
    ],
    contentEn: [
      'Text-to-image and text-to-video AI creates new visuals from a written description, usually with diffusion models that start from random noise and remove it step by step under the guidance of the text.'
    ],
    tags: ['ذكاء_اصطناعي_توليدي', 'توليد_الصور', 'توليد_الفيديو', 'نماذج_الانتشار', 'Stable_Diffusion'],
    tagsEn: ['Generative AI', 'Text to Image', 'Text to Video', 'Diffusion Models', 'Stable Diffusion'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'breast-cancer-prediction-machine-learning',
    slug: 'breast-cancer-prediction-machine-learning',
    title: 'التنبؤ بأورام الثدي بتعلم الآلة: كيف تميّز الخوارزميات الحميد من الخبيث؟',
    titleEn: 'Breast Tumour Prediction with Machine Learning: How Algorithms Tell Benign from Malignant',
    seoTitle: 'التنبؤ بأورام الثدي بتعلم الآلة: حميد أم خبيث؟',
    metaDescription: 'كيف تصنّف خوارزميات تعلم الآلة أورام الثدي إلى حميدة وخبيثة؟ شرح لقاعدة بيانات ويسكونسن، وتجربة تقارن خمس خوارزميات، وما الذي تعنيه الدقة طبياً.',
    seoTitleEn: 'Breast Tumour Prediction with Machine Learning',
    metaDescriptionEn: 'How machine learning classifies breast tumours as benign or malignant: the Wisconsin dataset, a test of five algorithms, and what accuracy means in practice.',
    category: 'الذكاء الاصطناعي الطبي',
    categoryEn: 'Medical AI',
    categoryColor: '#ec4899',
    image: '/images/articles/breast-cancer-prediction-machine-learning-3.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '8 دقائق قراءة',
    readTimeEn: '8 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'التنبؤ بأورام الثدي بتعلم الآلة هو تدريب خوارزمية على قياسات لأنوية الخلايا لتقدير ما إذا كانت الكتلة حميدة أو خبيثة، دعماً لقرار الطبيب لا بديلاً عنه.',
    excerptEn: 'Breast tumour prediction with machine learning trains an algorithm on cell-nucleus measurements to estimate whether a mass is benign or malignant, supporting the doctor rather than replacing them.',
    content: [
      'التنبؤ بأورام الثدي بتعلم الآلة هو تدريب خوارزمية على قياسات لأنوية الخلايا لتقدير ما إذا كانت الكتلة حميدة أو خبيثة، دعماً لقرار الطبيب لا بديلاً عنه.'
    ],
    contentEn: [
      'Breast tumour prediction with machine learning trains an algorithm on cell-nucleus measurements to estimate whether a mass is benign or malignant, supporting the doctor rather than replacing them.'
    ],
    tags: ['سرطان_الثدي', 'تعلم_الآلة', 'الذكاء_الاصطناعي_الطبي', 'تصنيف_الأورام', 'دعم_القرار_الطبي'],
    tagsEn: ['Breast Cancer', 'Machine Learning', 'Medical AI', 'Tumour Classification', 'Decision Support'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'windows-ai-npu-copilot-guide',
    slug: 'windows-ai-npu-copilot-guide',
    title: 'ويندوز في عصر الذكاء الاصطناعي: ما الذي تغيّر وما الذي تحتاجه فعلاً؟',
    titleEn: 'Windows in the AI Era: What Changed and What You Actually Need',
    seoTitle: 'ويندوز والذكاء الاصطناعي: دليل NPU وCopilot+ PC',
    metaDescription: 'ما هو حاسوب Copilot+ PC وما دور معالج NPU في ويندوز 11؟ شرح للفرق بين المعالجة المحلية والسحابية، وخصوصية Recall، ونصائح قبل شراء أجهزة لشركتك.',
    seoTitleEn: 'Windows and AI: A Guide to NPUs and Copilot+ PCs',
    metaDescriptionEn: 'What a Copilot+ PC is, what the NPU does in Windows 11, local versus cloud AI, how Recall handles privacy, and what to check before buying PCs for work.',
    category: 'أنظمة التشغيل والذكاء الاصطناعي',
    categoryEn: 'Operating Systems & AI',
    categoryColor: '#0ea5e9',
    image: '/images/articles/windows-ai-npu-copilot-guide-3.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '8 دقائق قراءة',
    readTimeEn: '8 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'ويندوز في عصر الذكاء الاصطناعي نظام يشغّل بعض النماذج الذكية على الجهاز نفسه عبر معالج عصبي NPU، ويستعين بالسحابة في المهام الأكبر.',
    excerptEn: 'Windows in the AI era runs some AI models on the device itself through a neural processing unit (NPU) and turns to the cloud for heavier tasks.',
    content: [
      'ويندوز في عصر الذكاء الاصطناعي نظام يشغّل بعض النماذج الذكية على الجهاز نفسه عبر معالج عصبي NPU، ويستعين بالسحابة في المهام الأكبر.'
    ],
    contentEn: [
      'Windows in the AI era runs some AI models on the device itself through a neural processing unit (NPU) and turns to the cloud for heavier tasks.'
    ],
    tags: ['ويندوز_11', 'معالج_NPU', 'الذكاء_الاصطناعي', 'الخصوصية', 'Copilot_PC'],
    tagsEn: ['Windows 11', 'NPU', 'Artificial Intelligence', 'Privacy', 'Copilot+ PC'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'website-cost-saudi',
    slug: 'website-cost-saudi',
    title: 'كم تكلفة تصميم موقع إلكتروني في السعودية 2027؟ الأسعار والعوامل',
    titleEn: 'How Much Does a Website Cost in Saudi Arabia in 2027? Prices and Factors',
    seoTitle: 'كم تكلفة تصميم موقع إلكتروني في السعودية 2027؟',
    metaDescription: 'تكلفة تصميم موقع إلكتروني في السعودية بالريال: نطاقات منشورة للموقع التعريفي والمتجر، سبعة عوامل تغيّر السعر، تكاليف سنوية مخفية، وجدول لمقارنة العروض.',
    seoTitleEn: 'Website Cost in Saudi Arabia 2027: Prices and Factors',
    metaDescriptionEn: 'Website cost in Saudi Arabia in riyals: published ranges for company sites and stores, seven price factors, yearly costs and a quote comparison table.',
    category: 'تصميم المواقع',
    categoryEn: 'Web Development',
    categoryColor: '#3b82f6',
    image: '/images/articles/website-cost-saudi-3.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '5 دقائق قراءة',
    readTimeEn: '5 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'نطاقات أسعار منشورة بالريال للموقع التعريفي والمتجر الإلكتروني، والعوامل التي ترفع السعر أو تخفضه، وجدول جاهز لمقارنة عروض الأسعار.',
    excerptEn: 'Published riyal price ranges for company sites and online stores, the factors that move the price, and a ready table for comparing quotes.',
    content: [
      'نطاقات أسعار منشورة بالريال للموقع التعريفي والمتجر الإلكتروني، والعوامل التي ترفع السعر أو تخفضه، وجدول جاهز لمقارنة عروض الأسعار.'
    ],
    contentEn: [
      'Published riyal price ranges for company sites and online stores, the factors that move the price, and a ready table for comparing quotes.'
    ],
    tags: ['تصميم_مواقع', 'تكلفة_موقع', 'السعودية', 'متجر_إلكتروني', 'عروض_الأسعار'],
    tagsEn: ['Website Cost', 'Web Design', 'Saudi Arabia', 'Online Store', 'Quotes'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'zatca-wave-25-guide',
    slug: 'zatca-wave-25-guide',
    title: 'الموجة 25 من الفوترة الإلكترونية: من تشملها وكيف تستعد قبل 1 فبراير 2027',
    titleEn: 'ZATCA E-Invoicing Wave 25: Who Is Covered and How to Prepare by 1 February 2027',
    seoTitle: 'الموجة 25 من الفوترة الإلكترونية: من تشمل وكيف تستعد',
    metaDescription: 'الموجة 25 من الفوترة الإلكترونية تشمل من تجاوزت إيراداته 187,500 ريال، والربط قبل 1 فبراير 2027. الفرق بين المرحلتين وخطة استعداد من 7 خطوات.',
    seoTitleEn: 'ZATCA E-Invoicing Wave 25: Who Is Covered, How to Prepare',
    metaDescriptionEn: 'ZATCA wave 25 covers businesses with taxable revenue above SAR 187,500, with integration due by 1 February 2027. Phase differences and a 7-step plan.',
    category: 'برامج المحاسبة',
    categoryEn: 'Accounting Software',
    categoryColor: '#10b981',
    image: '/images/articles/zatca-wave-25-guide-2.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '6 دقائق قراءة',
    readTimeEn: '6 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'تشمل الموجة 25 المنشآت التي تجاوزت إيراداتها الخاضعة للضريبة 187,500 ريال، والربط مع منصة فاتورة قبل 1 فبراير 2027. إليك ما يتغير وخطة استعداد عملية.',
    excerptEn: 'Wave 25 covers businesses with taxable revenue above SAR 187,500, which must integrate with Fatoora by 1 February 2027. Here is what changes and a practical plan.',
    content: [
      'تشمل الموجة 25 المنشآت التي تجاوزت إيراداتها الخاضعة للضريبة 187,500 ريال، والربط مع منصة فاتورة قبل 1 فبراير 2027. إليك ما يتغير وخطة استعداد عملية.'
    ],
    contentEn: [
      'Wave 25 covers businesses with taxable revenue above SAR 187,500, which must integrate with Fatoora by 1 February 2027. Here is what changes and a practical plan.'
    ],
    tags: ['الفوترة_الإلكترونية', 'الموجة_25', 'زاتكا', 'منصة_فاتورة', 'ضريبة_القيمة_المضافة'],
    tagsEn: ['E-Invoicing', 'ZATCA', 'Wave 25', 'Fatoora', 'VAT'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'custom-vs-ready-accounting',
    slug: 'custom-vs-ready-accounting',
    title: 'إنشاء تطبيق محاسبة خاص بشركتك أم شراء برنامج جاهز؟ دليل القرار',
    titleEn: 'Custom Accounting System or Ready-Made Software? A Decision Guide',
    seoTitle: 'إنشاء تطبيق محاسبة خاص أم برنامج جاهز؟ دليل القرار',
    metaDescription: 'متى تحتاج إنشاء تطبيق محاسبة خاص بشركتك ومتى يكفي البرنامج الجاهز؟ جدول مقارنة، ست علامات واضحة، حساب التكلفة على خمس سنوات، وحل وسط يوفر عليك.',
    seoTitleEn: 'Custom Accounting System or Ready-Made Software?',
    metaDescriptionEn: 'When do you need a custom accounting system and when is ready-made software enough? A comparison, six clear signs, a five-year cost method and a middle path.',
    category: 'برامج المحاسبة',
    categoryEn: 'Accounting Software',
    categoryColor: '#10b981',
    image: '/images/articles/custom-vs-ready-accounting-2.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '6 دقائق قراءة',
    readTimeEn: '6 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'متى يكفيك برنامج المحاسبة الجاهز ومتى تحتاج تطبيقاً خاصاً؟ ست علامات واضحة، وطريقة لحساب التكلفة على خمس سنوات، وحل وسط يناسب كثيراً من الشركات.',
    excerptEn: 'When ready-made accounting software is enough and when you need your own: six clear signs, a five-year cost method, and a middle path that suits many companies.',
    content: [
      'متى يكفيك برنامج المحاسبة الجاهز ومتى تحتاج تطبيقاً خاصاً؟ ست علامات واضحة، وطريقة لحساب التكلفة على خمس سنوات، وحل وسط يناسب كثيراً من الشركات.'
    ],
    contentEn: [
      'When ready-made accounting software is enough and when you need your own: six clear signs, a five-year cost method, and a middle path that suits many companies.'
    ],
    tags: ['برنامج_محاسبة', 'تطبيق_محاسبة', 'نظام_ERP', 'برمجة_خاصة', 'مقارنة'],
    tagsEn: ['Accounting Software', 'Custom ERP', 'Comparison', 'Business Systems', 'Integration'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'train-employees-new-system',
    slug: 'train-employees-new-system',
    title: 'كيف تدرّب موظفيك على نظام جديد دون تعطيل العمل؟ خطة من 6 خطوات',
    titleEn: 'How to Train Employees on a New System Without Stopping Work: 6 Steps',
    seoTitle: 'خطة تدريب الموظفين على نظام جديد في 6 خطوات',
    metaDescription: 'خطة تدريب الموظفين على نظام جديد دون تعطيل العمل: حصر المهام، بيئة تجريبية، جلسات حسب الدور، تشغيل متوازٍ بتاريخ انتهاء، وقائمة تحقق قبل الإطلاق.',
    seoTitleEn: 'How to Train Employees on a New System in 6 Steps',
    metaDescriptionEn: 'A plan to train employees on a new system without stopping work: task lists, a sandbox, role-based sessions, a fixed parallel run and a launch checklist.',
    category: 'البرمجيات المخصصة',
    categoryEn: 'Custom Software',
    categoryColor: '#8b5cf6',
    image: '/images/articles/train-employees-new-system-2.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '5 دقائق قراءة',
    readTimeEn: '5 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'لماذا يعود الموظفون إلى Excel بعد شراء نظام جديد؟ خطة عملية من ست خطوات لتدريب كل قسم حسب دوره، مع قائمة تحقق قبل يوم الإطلاق.',
    excerptEn: 'Why do staff return to Excel after a new system arrives? A practical six-step plan to train each department by role, with a launch checklist.',
    content: [
      'لماذا يعود الموظفون إلى Excel بعد شراء نظام جديد؟ خطة عملية من ست خطوات لتدريب كل قسم حسب دوره، مع قائمة تحقق قبل يوم الإطلاق.'
    ],
    contentEn: [
      'Why do staff return to Excel after a new system arrives? A practical six-step plan to train each department by role, with a launch checklist.'
    ],
    tags: ['تدريب_الموظفين', 'نظام_جديد', 'برمجيات_مخصصة', 'إدارة_التغيير', 'التحول_الرقمي'],
    tagsEn: ['Staff Training', 'New System', 'Custom Software', 'Change Management', 'Digital Transformation'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'choose-web-design-company',
    slug: 'choose-web-design-company',
    title: 'كيف تختار شركة تصميم مواقع في السعودية؟ 12 سؤالاً قبل التوقيع',
    titleEn: 'How to Choose a Web Design Company in Saudi Arabia: 12 Questions Before You Sign',
    seoTitle: 'كيف تختار شركة تصميم مواقع في السعودية؟ 12 سؤالاً',
    metaDescription: 'كيف تختار شركة تصميم مواقع في السعودية؟ 12 سؤالاً عن الأعمال السابقة والسرعة وGoogle والملكية وما بعد الإطلاق، مع جدول تقييم جاهز من 20 نقطة.',
    seoTitleEn: 'How to Choose a Web Design Company in Saudi Arabia',
    metaDescriptionEn: 'How to choose a web design company in Saudi Arabia: 12 questions on past work, speed, Google, ownership and support, plus a ready 20-point scorecard.',
    category: 'تصميم المواقع',
    categoryEn: 'Web Development',
    categoryColor: '#3b82f6',
    image: '/images/articles/choose-web-design-company-2.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '6 دقائق قراءة',
    readTimeEn: '6 min read',
    author: ARTICLE_AUTHOR,
    excerpt: '12 سؤالاً تكشف جودة شركة تصميم المواقع في مكالمة واحدة، مع الجواب المطمئن لكل سؤال وجدول تقييم جاهز تقارن به بين الشركات.',
    excerptEn: 'Twelve questions that reveal the quality of a web design company in one call, with the answers to look for and a ready scorecard.',
    content: [
      '12 سؤالاً تكشف جودة شركة تصميم المواقع في مكالمة واحدة، مع الجواب المطمئن لكل سؤال وجدول تقييم جاهز تقارن به بين الشركات.'
    ],
    contentEn: [
      'Twelve questions that reveal the quality of a web design company in one call, with the answers to look for and a ready scorecard.'
    ],
    tags: ['شركة_تصميم_مواقع', 'تصميم_مواقع', 'السعودية', 'نصائح_للشركات', 'SEO'],
    tagsEn: ['Web Design Company', 'Web Design', 'Saudi Arabia', 'Business Advice', 'SEO'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'mobile-app-cost-saudi',
    slug: 'mobile-app-cost-saudi',
    title: 'تكلفة برمجة تطبيق جوال في السعودية: من الفكرة إلى المتجر',
    titleEn: 'Mobile App Development Cost in Saudi Arabia: From Idea to App Store',
    seoTitle: 'تكلفة برمجة تطبيق جوال في السعودية 2027 بالريال',
    metaDescription: 'تكلفة برمجة تطبيق في السعودية بالريال: نطاقات منشورة للتطبيق البسيط والمتوسط والمعقد، رسوم Apple وGoogle، تكلفة الصيانة، وكيف تبدأ بميزانية محدودة.',
    seoTitleEn: 'Mobile App Development Cost in Saudi Arabia (2027)',
    metaDescriptionEn: 'App development cost in Saudi Arabia in riyals: published ranges for simple to complex apps, Apple and Google fees, maintenance, and how to start small.',
    category: 'تطبيقات الجوال',
    categoryEn: 'Mobile Apps',
    categoryColor: '#f97316',
    image: '/images/articles/mobile-app-cost-saudi-2.jpg',
    publishDate: '22 ديسمبر 2026',
    publishDateEn: 'Dec 22, 2026',
    publishedAt: '2026-12-22',
    readTime: '5 دقائق قراءة',
    readTimeEn: '5 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'نطاقات منشورة بالريال للتطبيق البسيط والمتوسط والمعقد، ورسوم متجري Apple وGoogle، وما الذي يرفع التكلفة فعلاً، وكيف تبدأ بنسخة أولى صغيرة.',
    excerptEn: 'Published riyal ranges for simple, medium and complex apps, Apple and Google store fees, what really raises the cost, and how to start with a small first version.',
    content: [
      'نطاقات منشورة بالريال للتطبيق البسيط والمتوسط والمعقد، ورسوم متجري Apple وGoogle، وما الذي يرفع التكلفة فعلاً، وكيف تبدأ بنسخة أولى صغيرة.'
    ],
    contentEn: [
      'Published riyal ranges for simple, medium and complex apps, Apple and Google store fees, what really raises the cost, and how to start with a small first version.'
    ],
    tags: ['تكلفة_تطبيق', 'برمجة_تطبيقات', 'تطبيقات_الجوال', 'Flutter', 'السعودية'],
    tagsEn: ['App Cost', 'Mobile Apps', 'App Development', 'Flutter', 'Saudi Arabia'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'digital-twin',
    slug: 'digital-twin',
    title: 'التوأم الرقمي: ما هو وكيف يعمل وما أهم تطبيقاته؟',
    titleEn: 'Digital Twin: Definition, Architecture, and Enterprise Applications',
    seoTitle: 'ما هو التوأم الرقمي؟ كيف يعمل وأبرز تطبيقاته',
    metaDescription: 'دليل شامل لفهم التوأم الرقمي Digital Twin: كيف يعمل، مكوناته، الفرق بينه وبين المحاكاة، وأهم تطبيقاته في الصناعة والمباني والصحة والتحديات التي تواجهه.',
    seoTitleEn: 'What Is a Digital Twin? Architecture and Applications',
    metaDescriptionEn: 'What a digital twin is, how it stays in sync with the real asset, how it differs from simulation, and where it pays off in industry and buildings.',
    category: 'التحول الرقمي',
    categoryEn: 'Digital Transformation',
    categoryColor: '#0aeec3',
    image: '/images/articles/digital-twin.jpg',
    publishDate: '20 سبتمبر 2026',
    publishDateEn: 'Sep 20, 2026',
    publishedAt: '2026-09-20',
    readTime: '12 دقيقة قراءة',
    readTimeEn: '12 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'التوأم الرقمي (Digital Twin) هو تمثيل رقمي قائم على البيانات لكيان أو عملية في العالم الحقيقي، تتم مزامنته مع الواقع بدرجة وتواتر يناسبان الهدف من استخدامه، لمراقبة الأداء واختبار السيناريوهات ودعم القرار.',
    excerptEn: 'A Digital Twin is a comprehensive, data-driven virtual representation of real-world entities or processes, synchronized at purpose-driven fidelity for monitoring, predictive analysis, and decision support.',
    content: [
      'التوأم الرقمي (Digital Twin) هو تمثيل رقمي قائم على البيانات لكيان أو عملية في العالم الحقيقي، تتم مزامنته مع الواقع بدرجة وتواتر يناسبان الهدف من استخدامه.',
      'لا يقتصر دوره على عرض شكل الأصل، بل يمكن استخدامه لمراقبة حالته، وتحليل سلوكه، وتجربة السيناريوهات، والتنبؤ بالمشكلات، ودعم اتخاذ القرار.',
      'ويعرّف Digital Twin Consortium التوأم الرقمي بأنه تمثيل افتراضي متكامل قائم على البيانات لكيانات وعمليات في العالم الحقيقي، مع تفاعل متزامن بتواتر ومستوى دقة محددين.'
    ],
    contentEn: [
      'A Digital Twin is a data-driven digital representation of a physical asset, process, or system, synchronized at a specified frequency and fidelity.',
      'It goes beyond 3D visualization to enable continuous monitoring, what-if scenario simulations, anomaly detection, and operational optimization.'
    ],
    tags: ['التوأم_الرقمي', 'إنترنت_الأشياء', 'التحول_الرقمي', 'المحاكاة', 'أنظمة_ذكية', 'Digital_Twin'],
    tagsEn: ["Digital Twin", "Internet of Things", "Digital Transformation", "Simulation", "Smart Systems"],
    initialLikes: 184,
    initialComments: []
  },
  {
    id: 'affective-computing',
    slug: 'affective-computing',
    title: 'الحوسبة العاطفية: كيف يحلل الذكاء الاصطناعي التعبير العاطفي؟',
    titleEn: 'Affective Computing: How AI Analyzes Human Emotional Expressions',
    seoTitle: 'الحوسبة العاطفية: كيف يحلل الذكاء الاصطناعي المشاعر؟',
    metaDescription: 'تعرّف على الحوسبة العاطفية: كيف يحلل الذكاء الاصطناعي الوجه والصوت والنص والإشارات الحيوية، وما تطبيقاتها وحدودها ومخاطرها الأخلاقية.',
    seoTitleEn: 'Affective Computing: How AI Reads Emotional Expression',
    metaDescriptionEn: 'Learn how affective computing uses faces, voice, text and physiological signals to estimate emotion, where it works, and why it is not mind reading.',
    category: 'ذكاء اصطناعي',
    categoryEn: 'Artificial Intelligence',
    categoryColor: '#8b5cf6',
    image: '/images/articles/affective-computing.jpg',
    publishDate: '20 سبتمبر 2026',
    publishDateEn: 'Sep 20, 2026',
    publishedAt: '2026-09-20',
    readTime: '14 دقيقة قراءة',
    readTimeEn: '14 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'الحوسبة العاطفية (Affective Computing) تجمع بين الذكاء الاصطناعي وعلم النفس والتفاعل الإنساني الحاسوبي لرصد الإشارات التعبيرية في الوجه والصوت والنص والإشارات الفسيولوجية، مع الاحتفاظ بحدود عدم اليقين والسياق.',
    excerptEn: 'Affective Computing bridges artificial intelligence, psychology, and HCI to measure expressive signals across facial movements, vocal tonality, text, and physiological telemetry without over-claiming mind reading.',
    content: [
      'الحوسبة العاطفية (Affective Computing) هي مجال يجمع بين الذكاء الاصطناعي وعلوم الحاسوب وعلم النفس والتفاعل بين الإنسان والآلة لبناء أنظمة تستطيع رصد بعض الإشارات المرتبطة بالتعبير العاطفي، وتمثيلها أو الاستجابة لها.',
      'النظام لا يملك وصولًا مباشرًا إلى “الشعور الحقيقي” داخل الإنسان؛ بل يحلل إشارات قابلة للقياس ثم يستنتج منها احتمالات أو أنماطًا مرتبطة بالتعبير والحالة والسياق.',
      'يرتبط تأسيس المجال الحديث بصورة وثيقة بأعمال Rosalind W. Picard في MIT Media Lab عام 1995.'
    ],
    contentEn: [
      'Affective Computing studies systems that can recognize, interpret, and simulate human affective states.',
      'Modern scientific consensus emphasizes measuring expressions and physiological markers as contextual cues rather than deterministic emotional ground truth.'
    ],
    tags: ['الحوسبة_العاطفية', 'الذكاء_الاصطناعي', 'التفاعل_البشري_الحاسوبي', 'الرؤية_الحاسوبية', 'Affective_AI'],
    tagsEn: ["Affective Computing", "Artificial Intelligence", "Human-Computer Interaction", "Computer Vision", "Affective AI"],
    initialLikes: 215,
    initialComments: []
  },
  {
    id: 'emotion-aware-recommendation',
    slug: 'emotion-aware-recommendation',
    title: 'تحليل تعابير الوجه بالكاميرا وتخصيص المحتوى: كيف تعمل أنظمة التوصية الواعية بالعاطفة؟',
    titleEn: 'Facial Expression Analysis for Emotion-Aware Recommendation Systems',
    seoTitle: 'أنظمة التوصية الواعية بالعاطفة وتحليل تعابير الوجه',
    metaDescription: 'كيف تُستخدم تعابير الوجه من الكاميرا كإشارة في أنظمة التوصية: من اكتشاف الوجه وCNN إلى تخصيص المحتوى، مع حدودها العلمية ومخاطر الخصوصية.',
    seoTitleEn: 'Emotion-Aware Recommendation with Facial Expressions',
    metaDescriptionEn: 'How facial expressions from a camera can feed a recommender system as a contextual signal, from face detection to ranking, plus privacy and bias limits.',
    category: 'أنظمة التوصية',
    categoryEn: 'Recommender Systems',
    categoryColor: '#ec4899',
    image: '/images/articles/emotion-aware-recommendation.jpg',
    publishDate: '20 سبتمبر 2026',
    publishDateEn: 'Sep 20, 2026',
    publishedAt: '2026-09-20',
    readTime: '15 دقيقة قراءة',
    readTimeEn: '15 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'كيفية استخدام الرؤية الحاسوبية لتحليل تعابير وحركات الوجه واستخدامها كإشارة احتمالية سياقية في محركات التوصية، مع معالجة قيود الخصوصية والحوكمة والتحيز الخوارزمي.',
    excerptEn: 'Architectural walkthrough on leveraging computer vision facial landmarks as contextual probabilistic signals in recommender systems, handling privacy bounds and algorithmic bias.',
    content: [
      'يمكن استخدام الكاميرا لتحليل أنماط الحركة والتعبير في الوجه، ثم تحويلها إلى تقديرات احتمالية يمكن إضافتها إلى أنظمة التوصية كإشارة سياقية تساعد على تخصيص المحتوى.',
      'من المهم التفريق بين تحليل تعبير الوجه وبين معرفة المشاعر الداخلية الحقيقية؛ فالصورة لا تمنح النظام وصولًا مباشرًا إلى ما يشعر به الإنسان.',
      'سلسلة النظام تتدرج: كاميرا ← اكتشاف الوجه ← تحليل التعبير ← تقدير احتمالي ← دمج مع سياق المستخدم ← محرك توصية ← محتوى مقترح ← تغذية راجعة.'
    ],
    contentEn: [
      'Visual emotion estimation uses convolutional networks and landmark tracking to inject real-time probabilistic mood indicators into recommendation pipelines.',
      'Robust architectures combine facial cues with explicit user history and privacy-preserving local on-device inference.'
    ],
    tags: ['أنظمة_التوصية', 'تعابير_الوجه', 'الرؤية_الحاسوبية', 'الحوسبة_العاطفية', 'تخصيص_المحتوى', 'Recommender_Systems'],
    tagsEn: ["Recommender Systems", "Facial Expressions", "Computer Vision", "Affective Computing", "Content Personalization"],
    initialLikes: 168,
    initialComments: []
  },
  {
    id: 'model-context-protocol-mcp',
    slug: 'model-context-protocol-mcp',
    title: 'ما هو بروتوكول MCP؟ كيف يربط نماذج الذكاء الاصطناعي بالأدوات والبيانات؟',
    titleEn: 'Model Context Protocol (MCP): Standardizing AI Tool & Data Integration',
    seoTitle: 'ما هو بروتوكول MCP؟ ربط الذكاء الاصطناعي بالأدوات',
    metaDescription: 'دليل عملي لبروتوكول MCP: معماريته، الأدوات والموارد والقوالب، طرق النقل والأمان، والفرق بينه وبين APIs وFunction Calling وLangChain.',
    seoTitleEn: 'Model Context Protocol (MCP): Connect AI to Tools & Data',
    metaDescriptionEn: 'What the Model Context Protocol is, how MCP servers expose tools, resources and prompts to AI agents, which transports it uses, and how to secure it.',
    category: 'معمارية النظم',
    categoryEn: 'Systems Architecture',
    categoryColor: '#3b82f6',
    image: '/images/articles/model-context-protocol-mcp.jpg',
    publishDate: '20 سبتمبر 2026',
    publishDateEn: 'Sep 20, 2026',
    publishedAt: '2026-09-20',
    readTime: '16 دقيقة قراءة',
    readTimeEn: '16 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'Model Context Protocol (MCP) هو معيار مفتوح يوفّر طريقة موحدة لربط تطبيقات ووكلاء الذكاء الاصطناعي بالأدوات وقواعد البيانات والموارد الخارجية، مقللاً كود الربط المخصص ومعززاً الأمان.',
    excerptEn: 'Model Context Protocol (MCP) is the open industry standard unifying how generative AI agents and models interface with external tools, APIs, and databases via standardized transports.',
    content: [
      'Model Context Protocol (MCP) هو معيار مفتوح يوفّر طريقة موحدة لربط تطبيقات الذكاء الاصطناعي بالأدوات والبيانات والأنظمة الخارجية.',
      'بدل أن يبني المطور تكاملًا مختلفًا لكل نموذج ولكل خدمة، يمكنه إنشاء MCP Server يعرّف قدراته بطريقة معيارية، ثم تتصل به تطبيقات تدعم MCP لاكتشاف هذه القدرات واستخدامها.',
      'قدمته Anthropic في نوفمبر 2024 وتبرعت به إلى Agentic AI Foundation التابعة لـ Linux Foundation في 2025.'
    ],
    contentEn: [
      'Model Context Protocol is an open standard establishing a unified bridge between LLM hosts and external tool/data servers.',
      'It solves the M×N integration problem by standardizing tool definitions, prompts, and resources across heterogeneous AI platforms.'
    ],
    tags: ['بروتوكول_MCP', 'وكلاء_الذكاء_الاصطناعي', 'تكامل_البيانات', 'LLM_Tools', 'Anthropic', 'Model_Context_Protocol'],
    tagsEn: ["MCP", "Model Context Protocol", "AI Agents", "Data Integration", "LLM Tools", "Anthropic", "AI Protocols"],
    initialLikes: 290,
    initialComments: []
  },
  {
    id: 'next-token-prediction',
    slug: 'next-token-prediction',
    title: 'كيف تتنبأ نماذج الذكاء الاصطناعي بالكلمة التالية؟ من N-gram إلى Transformers',
    titleEn: 'Next Token Prediction: From N-grams to Transformers and Arabic LLMs',
    seoTitle: 'كيف تتنبأ النماذج اللغوية بالكلمة التالية؟',
    metaDescription: 'شرح عملي للتنبؤ بالكلمة التالية في النماذج اللغوية: من N-gram وLSTM إلى Transformers، واستراتيجيات التوليد، وتحديات العربية ونماذج Jais وALLaM.',
    seoTitleEn: 'Next Token Prediction: From N-grams to Transformers',
    metaDescriptionEn: 'How language models predict the next token: from N-grams and LSTMs to Transformers, decoding strategies, and tokenizing Arabic for LLMs like Jais.',
    category: 'معالجة اللغات الطبيعية',
    categoryEn: 'NLP & LLMs',
    categoryColor: '#f59e0b',
    image: '/images/articles/next-token-prediction.jpg',
    publishDate: '20 سبتمبر 2026',
    publishDateEn: 'Sep 20, 2026',
    publishedAt: '2026-09-20',
    readTime: '15 دقيقة قراءة',
    readTimeEn: '15 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'تعتمد النماذج اللغوية التوليدية على تقدير ما يُرجح أن يأتي بعد السياق؛ استعراض تطور النمذجة من N-gram وRNN إلى Transformers، وتحديات الصرف واللهجات والرمزنة في اللغة العربية ونماذج Jais وALLaM.',
    excerptEn: 'In-depth technical breakdown of next token prediction: from historical N-grams and LSTMs to causal self-attention Transformers, decoding heuristics, and Arabic morphology tokenization.',
    content: [
      'تعتمد النماذج اللغوية التوليدية على مهمة تبدو بسيطة ظاهريًا: تقدير ما الذي يُرجح أن يأتي بعد السياق الحالي.',
      'في النماذج الحديثة، الأدق غالبًا أن نقول التنبؤ بالرمز التالي (Next Token Prediction) لا بالكلمة التالية حرفيًا، لأن النص يُقسَّم إلى Tokens.',
      'تطورت النمذجة من N-gram الإحصائية إلى RNN وLSTM وصولًا إلى معمارية Transformer Decoder-only التي تشكل أساس النماذج التوليدية المعاصرة.'
    ],
    contentEn: [
      'Generative language models estimate probability distributions over token vocabularies given preceding context sequences.',
      'Understanding tokenization granularity, causal masking, and decoding heuristics is fundamental to engineering with modern LLMs like Jais and ALLaM.'
    ],
    tags: ['معالجة_اللغات_الطبيعية', 'النماذج_اللغوية', 'Transformers', 'Next_Token_Prediction', 'الذكاء_الاصطناعي', 'اللغة_العربية'],
    tagsEn: ["NLP", "Language Models", "Transformers", "Next Token Prediction", "Artificial Intelligence", "Arabic Language"],
    initialLikes: 230,
    initialComments: []
  },
  {
    id: '5g-iot',
    slug: '5g-iot',
    title: 'كيف تؤثر شبكات 5G في إنترنت الأشياء؟ السرعة والزمن والتوسع و5G-Advanced',
    titleEn: 'How 5G Transforms the Internet of Things: Speed, Latency, Massive IoT, and 5G-Advanced',
    seoTitle: 'أثر 5G على إنترنت الأشياء: السرعة والزمن وRedCap',
    metaDescription: 'دليل شامل يوضح أثر 5G على إنترنت الأشياء (IoT): متى تحتاج eMBB وURLLC وmMTC وRedCap، وبدائل مثل NB-IoT وLoRaWAN، مع معايير 3GPP و5G-Advanced.',
    seoTitleEn: 'How 5G Transforms IoT: Latency, Massive IoT & RedCap',
    metaDescriptionEn: 'How 5G changes IoT: when to use eMBB, URLLC, mMTC or RedCap, how it compares with NB-IoT and LoRaWAN, and what 5G-Advanced adds.',
    category: 'اتصالات وشبكات',
    categoryEn: 'Networks & Telecom',
    categoryColor: '#06b6d4',
    image: '/images/articles/5g-iot.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '15 دقيقة قراءة',
    readTimeEn: '15 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'دليل شامل يوضح أثر 5G على إنترنت الأشياء: متى تحتاج التطبيقات الصناعية والحضرية إلى eMBB وURLLC وmMTC، وما دور RedCap وNB-IoT ومعايير 3GPP حتى 5G-Advanced.',
    excerptEn: 'Comprehensive guide to how 5G impacts IoT: evaluating eMBB, URLLC, mMTC, RedCap, and legacy LPWANs across industrial, smart city, and mission-critical deployments.',
    content: [
      'تعد شبكات الجيل الخامس (5G) نقلة نوعية في دعم إنترنت الأشياء، حيث تجاوزت مجرد رفع سرعات التنزيل للهواتف إلى تصميم طبقات مخصصة لتلبية احتياجات التطبيقات الصناعية والحرجة.',
      'تقسم معايير 3GPP استخدامات 5G إلى ثلاث فئات رئيسية: eMBB للسرعات العالية، URLLC للاتصالات فائقة الموثوقية وزمن الاستجابة المنخفض، وmMTC للتوصيل الكثيف للحساسات والأجهزة.',
      'يقدم تقريرنا تحليلاً عملياً لمهندسي النظم لاختيار البروتوكول والشبكة المناسبة وتجنب التكاليف غير المبررة عند استخدام 5G في بيئات العمل الحقيقية.'
    ],
    contentEn: [
      '5G represents a paradigm shift for IoT, extending beyond smartphone bandwidth into specialized service domains tailored for industrial and mission-critical applications.',
      '3GPP architecture divides 5G into eMBB, URLLC, and mMTC, supported by 5G-Advanced (Release 18/19) and RedCap technologies.'
    ],
    tags: ['شبكات_5G', 'إنترنت_الأشياء', 'اتصالات_لاسلكية', 'RedCap', 'URLLC', 'mMTC', 'IoT'],
    tagsEn: ["5G", "Internet of Things", "URLLC", "eMBB", "mMTC", "RedCap", "NB-IoT", "5G-Advanced"],
    initialLikes: 215,
    initialComments: []
  },
  {
    id: 'facial-expression-recognition-ai',
    slug: 'facial-expression-recognition-ai',
    title: 'كيف يتعرف الذكاء الاصطناعي على تعابير الوجه؟ شرح FER وFACS وCNN',
    titleEn: 'Facial Expression Recognition with AI: CNNs, FACS, and Vision Transformers',
    seoTitle: 'التعرف على تعابير الوجه بالذكاء الاصطناعي: FER وFACS',
    metaDescription: 'دليل شامل لفهم كيفية تعرف الذكاء الاصطناعي على تعابير الوجه: من FACS ووحدات الحركة AU إلى CNN وVision Transformers، ومشاكل الإضاءة والانحياز الأخلاقي.',
    seoTitleEn: 'Facial Expression Recognition with AI: FACS, CNNs, ViT',
    metaDescriptionEn: 'How AI recognizes facial expressions: FACS action units, landmark tracking, deep CNNs and Vision Transformers, and how to handle real-world bias.',
    category: 'رؤية حاسوبية',
    categoryEn: 'Computer Vision',
    categoryColor: '#ec4899',
    image: '/images/articles/facial-expression-recognition-ai.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '18 دقيقة قراءة',
    readTimeEn: '18 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'كيف تحلل الخوارزميات الحركات الدقيقة لعضلات الوجه؟ استعراض لنظام FACS ووحدات العمل Action Units، ومعمارية CNN وVision Transformers، وتحديات الإضاءة والزوايا والأخلاقيات.',
    excerptEn: 'A technical exploration of Facial Expression Recognition (FER): FACS action units, landmark tracking, deep CNNs, Vision Transformers, and addressing real-world bias.',
    content: [
      'يعتمد التعرف الآلي على تعابير الوجه (FER) على تحويل إشارات الصورة الدقيقة إلى استدلالات حول التعبير الظاهري للوجه باستخدام الرؤية الحاسوبية ونظام FACS.',
      'يمر النظام بمراحل متسلسلة: كشف الوجه (Face Detection)، تحديد المعالم (Landmark Alignment)، استخراج الخصائص عبر CNN أو Vision Transformers، وتصنيف التعبير.',
      'توضح دراستنا الفروقات الجوهرية بين التعرف على حركة العضلات السطحية والاستنتاج العاطفي الداخلي، مع معايير الخصوصية وحماية البيانات في الأنظمة المدمجة.'
    ],
    contentEn: [
      'Facial Expression Recognition (FER) utilizes computer vision and the Facial Action Coding System (FACS) to map micro-muscular movements into expressive probability distributions.',
      'Modern pipelines combine facial landmark detection with spatial-temporal CNNs and Vision Transformers while maintaining ethical and privacy boundaries.'
    ],
    tags: ['رؤية_حاسوبية', 'تعابير_الوجه', 'FER', 'FACS', 'CNN', 'ذكاء_اصطناعي', 'Vision_Transformers'],
    tagsEn: ["Computer Vision", "Facial Expressions", "FER", "FACS", "CNN", "Artificial Intelligence", "Vision Transformers"],
    initialLikes: 278,
    initialComments: []
  },
  {
    id: 'internet-of-things-iot',
    slug: 'internet-of-things-iot',
    title: 'ما هو إنترنت الأشياء (IoT)؟ البنية والبروتوكولات والتطبيقات والأمان',
    titleEn: 'What is IoT? Architecture, Protocols, Edge vs Cloud, and Security Standards',
    seoTitle: 'ما هو إنترنت الأشياء IoT؟ البنية والبروتوكولات والأمان',
    metaDescription: 'دليل شامل لإنترنت الأشياء (IoT): البنية الهندسية، مقارنة MQTT وCoAP، تقنيات الاتصال LoRaWAN وNB-IoT وMatter، أمن الأنظمة وفق NIST والمعايير المعتمدة.',
    seoTitleEn: 'What Is IoT? Architecture, Protocols and Security',
    metaDescriptionEn: 'An engineering guide to IoT: layered architecture, MQTT vs CoAP vs Matter, LoRaWAN and NB-IoT, edge vs cloud processing and lifecycle security.',
    category: 'إنترنت الأشياء',
    categoryEn: 'Internet of Things',
    categoryColor: '#10b981',
    image: '/images/articles/internet-of-things-iot.jpg',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '17 دقيقة قراءة',
    readTimeEn: '17 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'الدليل الشامل لفهم إنترنت الأشياء: البنية الطبقية من الحساسات إلى السحابة، مقارنة عملية بين MQTT وCoAP وHTTP، تقنيات LPWAN وMatter، ومعايير أمان NISTIR 8259.',
    excerptEn: 'The definitive engineering pillar on the Internet of Things: layered architecture, protocol comparisons (MQTT, CoAP, Matter), edge vs cloud processing, and lifecycle security.',
    content: [
      'إنترنت الأشياء (IoT) ليس مجرد ربط أجهزة بالإنترنت، بل هو منظومة هندسية متكاملة تقوم على: الاستشعار، التوصيل، المعالجة، اتخاذ القرار، والتنفيذ الفيزيائي.',
      'تتنوع بروتوكولات الاتصال بين طبقة نقل البيانات كالراديو والشبكات المحلية (Wi-Fi، Zigbee، LoRaWAN) وطبقة التطبيقات المتخصصة كـ MQTT وCoAP وMatter.',
      'يوفر المقال منهجية هندسية كاملة لتصميم حلول IoT قابلة للتوسع مع تغطية متطلبات الأمن السيبراني وفق إرشادات NIST وتحديثات 2026.'
    ],
    contentEn: [
      'The Internet of Things encompasses an end-to-end architecture: sensing, connectivity, data processing, autonomous decision-making, and physical actuation.',
      'This engineering guide compares transport technologies (LoRaWAN, NB-IoT) with messaging protocols (MQTT, CoAP, Matter) and NISTIR 8259 security baselines.'
    ],
    tags: ['إنترنت_الأشياء', 'IoT', 'MQTT', 'CoAP', 'LoRaWAN', 'أنظمة_ذكية', 'Matter'],
    tagsEn: ["Internet of Things", "IoT", "MQTT", "CoAP", "LoRaWAN", "NB-IoT", "LTE-M", "Matter", "Edge Computing", "AIoT", "IoT Security"],
    initialLikes: 340,
    initialComments: []
  },
  {
    id: 'embedded-serial-protocols',
    slug: 'embedded-serial-protocols',
    title: 'UART أم I2C أم SPI أم RS-232؟ دليل اختيار بروتوكول الاتصال للنظم المدمجة',
    titleEn: 'UART vs I2C vs SPI vs RS-232: Embedded Serial Communication Protocols Guide',
    seoTitle: 'UART أم I2C أم SPI أم RS-232؟ دليل الاختيار للنظم المدمجة',
    metaDescription: 'مقارنة هندسية شاملة بين UART وI2C وSPI وRS-232 وRS-485: السرعات، المسافات، استهلاك الأسلاك، ومصفوفة قرار عملية للمهندسين ومطوري الأنظمة المدمجة.',
    seoTitleEn: 'UART vs I2C vs SPI vs RS-232: Embedded Protocols Guide',
    category: 'أنظمة مدمجة',
    categoryEn: 'Embedded Systems',
    categoryColor: '#f97316',
    image: '/images/articles/embedded-serial-protocols.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '20 دقيقة قراءة',
    readTimeEn: '20 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'دليل هندسي مقارن لاختيار واجهات الاتصال التسلسلية في المتحكمات الدقيقة: تحليل تقني للسرعات، عدد الأسلاك، مستويات الجهد، ومصفوفة قرار عملية لاختيار البروتوكول المناسب.',
    excerptEn: 'A practical engineering guide comparing UART, I2C, SPI, and RS-232/RS-485: wiring efficiency, clocking, signal integrity, and hardware decision matrices.',
    content: [
      'تعتبر واجهات الاتصال التسلسلي العصب الرئيسي لربط المتحكمات الدقيقة بالحساسات والذواكر والملحقات في النظم المدمجة.',
      'يقدم المقال مقارنة تفصيلية بين UART (غير المتزامن، نقطة لنقطة)، I2C (المتزامن بسلكين والمتعدد الأطراف)، SPI (المتزامن عالي السرعة بـ 4 أسلاك)، وRS-232/RS-485 (للبيئات الصناعية).',
      'يتضمن المقال نصائح استكشاف الأخطاء باستخدام Logic Analyzer وفحص تكامل الإشارة ومصفوفة اختيار سريعة تناسب قيود التصميم الإلكتروني.'
    ],
    contentEn: [
      'Serial communication interfaces provide essential connectivity between microcontrollers, sensors, flash memories, and peripheral ICs.',
      'Detailed analysis covering asynchronous UART, 2-wire multi-device I2C, high-throughput synchronous SPI, and industrial RS-232/RS-485 transceivers.'
    ],
    tags: ['أنظمة_مدمجة', 'UART', 'I2C', 'SPI', 'RS232', 'متحكمات_دقيقة', 'إلكترونيات'],
    tagsEn: ["Embedded Systems", "UART", "I2C", "SPI", "RS232", "Microcontrollers", "Electronics"],
    initialLikes: 310,
    initialComments: []
  },
  {
    id: 'ai-image-classification',
    slug: 'ai-image-classification',
    title: 'كيف يعمل تصنيف الصور بالذكاء الاصطناعي؟ من CNN إلى Vision Transformers',
    titleEn: 'AI Image Classification: From Convolutional Neural Networks to Vision Transformers',
    seoTitle: 'تصنيف الصور بالذكاء الاصطناعي: من CNN إلى ViT',
    metaDescription: 'دليل متكامل في تصنيف الصور: كيف تعالج الشبكات العصبية الصور، الفرق بين CNN وViT وCLIP، مراحل التدريب وتجهيز البيانات، وحلول مشاكل العالم الحقيقي.',
    seoTitleEn: 'AI Image Classification: From CNNs to Vision Transformers',
    metaDescriptionEn: 'How image classification works: convolutions, ResNet backbones, Vision Transformers, multimodal CLIP, data preparation and how to evaluate a model.',
    category: 'رؤية حاسوبية',
    categoryEn: 'Computer Vision',
    categoryColor: '#ec4899',
    image: '/images/articles/ai-image-classification.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '19 دقيقة قراءة',
    readTimeEn: '19 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'دليل معمق في تصنيف الصور الرقمية: من استخراج الميزات التلافيفية عبر CNN إلى معالجة الباتشات باستخدام Vision Transformers وCLIP، مع مقاييس التقييم وتحديات العالم الواقعي.',
    excerptEn: 'Comprehensive technical deep dive into image classification: convolution operations, ResNet backbones, Vision Transformers (ViT), multimodal CLIP, and metric evaluation.',
    content: [
      'يمثل تصنيف الصور المهمة التأسيسية في مجال الرؤية الحاسوبية، حيث تترجم الشبكات العصبية مصفوفات البيكسلات إلى تنبؤات احتمالية دقيقة.',
      'يوضح المقال التطور المعماري من الشبكات التلافيفية التقليدية CNNs ونماذج ResNet إلى Vision Transformers التي تطبق آليات الانتباه الذاتي على رقع الصور.',
      'كما يتطرق الدليل إلى معالجة تحديات التحيز وتغير توزيع البيانات (Distribution Shift) وحلول التدريب الفعال باستخدام Transfer Learning.'
    ],
    contentEn: [
      'Image classification forms the cornerstone of modern computer vision, transforming raw pixel arrays into calibrated category probability distributions.',
      'Covers structural evolution from spatial convolutions and residual networks to Vision Transformers and contrastive language-image pre-training (CLIP).'
    ],
    tags: ['تصنيف_الصور', 'رؤية_حاسوبية', 'CNN', 'Vision_Transformers', 'ResNet', 'ذكاء_اصطناعي'],
    tagsEn: ["Image Classification", "Computer Vision", "CNN", "Vision Transformers", "ResNet", "Artificial Intelligence"],
    initialLikes: 265,
    initialComments: []
  },
  {
    id: '5g-nr-radio-architecture',
    slug: '5g-nr-radio-architecture',
    title: 'كيف تعمل شبكات 5G تقنيًا؟ شرح 5G NR وOFDM وMIMO وFronthaul',
    titleEn: '5G Technical Deep Dive: 5G NR, OFDM, Massive MIMO, and Open RAN Fronthaul',
    seoTitle: 'كيف تعمل شبكات 5G؟ شرح 5G NR وOFDM وMIMO',
    metaDescription: 'شرح هندسي معمق لشبكات 5G: معمارية 5G NR، توليد الإشارات وتشكيل الحزم Beamforming، طبقة الراديو وFronthaul، وتحديات الترددات العالية mmWave.',
    seoTitleEn: '5G NR Explained: OFDM, Massive MIMO and Fronthaul',
    metaDescriptionEn: 'A technical guide to 5G New Radio: numerology, OFDM waveforms, beamforming, Massive MIMO and the Open RAN 7.2x fronthaul split.',
    category: 'اتصالات وشبكات',
    categoryEn: 'Networks & Telecom',
    categoryColor: '#06b6d4',
    image: '/images/articles/5g-nr-radio-architecture.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '16 دقيقة قراءة',
    readTimeEn: '16 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'تحليل هندسي تقني شامل لكيفية عمل 5G NR: تباعد الحوامل الفرعية في OFDM، مصفوفات الهوائيات Massive MIMO، تشكيل الحزم Beamforming، وواجهات Fronthaul في O-RAN.',
    excerptEn: 'A technical breakdown of 5G New Radio: flexible numerology, OFDM waveforms, 3D beamforming, Massive MIMO channel state estimation, and Open RAN split 7.2x fronthaul.',
    content: [
      'تعتمد شبكات 5G New Radio (NR) على معمارية راديو فيزيائية متطورة تتجاوز قيود الأجيال السابقة عبر مرونة تباعد الترددات (Numerology) ونطاقات FR1 وFR2.',
      'يشرح المقال بالتفصيل آليات تشكيل الحزم الهوائية Beamforming ومصفوفات Massive MIMO التي تركز الطاقة الراديوية بدقة نحو المستخدمين، ومعالجة التلاشي اللاسلكي.',
      'يقدم الدليل نظرة معمارية على تقسيم المحطات اللاسلكية (O-RAN) وتقسيم الوظائف بين RU وDU وCU وتطبيقات شبكات النقل Fronthaul ذات النطاق العريض.'
    ],
    contentEn: [
      '5G New Radio (NR) re-engineers the physical wireless interface with flexible OFDM numerologies and scalable subcarrier spacing spanning sub-6GHz and mmWave bands.',
      'In-depth study of Massive MIMO spatial multiplexing, digital beamforming, and Open RAN 7.2x functional split fronthaul synchronization.'
    ],
    tags: ['شبكات_5G', '5G_NR', 'اتصالات', 'MIMO', 'Beamforming', 'OFDM', 'Open_RAN'],
    tagsEn: ["5G Networks", "5G NR", "Telecommunications", "MIMO", "Beamforming", "OFDM", "Open RAN"],
    initialLikes: 195,
    initialComments: []
  },
  {
    id: 'smart-ai-ride-pooling',
    slug: 'smart-ai-ride-pooling',
    title: 'كيف تعمل مشاركة الرحلات الذكية بالذكاء الاصطناعي؟ من المطابقة إلى تقليل الازدحام',
    titleEn: 'Smart AI Ride-Pooling: Algorithms, Dynamic Routing, and Urban Congestion Reduction',
    seoTitle: 'مشاركة الرحلات الذكية بالذكاء الاصطناعي: كيف تعمل؟',
    metaDescription: 'تحليل تقني شامل لنظم مشاركة الرحلات الذكية: خوارزميات المطابقة والتسعير الديناميكي وتوجيه المركبات لحل معضلة الازدحام المروري في المدن الذكية.',
    seoTitleEn: 'AI Ride-Pooling: Matching, Routing and Less Congestion',
    metaDescriptionEn: 'How AI ride-pooling works: matching shared requests, dynamic vehicle routing (DARP), and balancing passenger detours to cut city traffic congestion.',
    category: 'أنظمة ذكية ونقل',
    categoryEn: 'Smart Mobility & AI',
    categoryColor: '#3b82f6',
    image: '/images/articles/smart-ai-ride-pooling.png',
    publishDate: '21 سبتمبر 2026',
    publishDateEn: 'Sep 21, 2026',
    publishedAt: '2026-09-21',
    readTime: '22 دقيقة قراءة',
    readTimeEn: '22 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'كيف تحل خوارزميات الذكاء الاصطناعي معضلة مشاركة الرحلات؟ دراسة شاملة لمطابقة الركاب، إعادة توجيه المسارات اللحظية، وتخفيف الانبعاثات والازدحام في المدن الذكية.',
    excerptEn: 'Algorithmic deep dive into on-demand shared ride-pooling: combinatorial request matching, dynamic vehicle routing (DARP), and balancing passenger detour times.',
    content: [
      'تختلف مشاركة الرحلات التشاركية الذكية (Ride-Pooling) عن مجرد طلب سيارة أجرة (Ride-Hailing)، حيث تهدف لدمج عدة ركاب ذوي مسارات متقاربة في مركبة واحدة.',
      'يتطلب النظام خوارزميات عالية التعقيد لحل مسألة توجيه المركبات متعددة المسارات (DARP) في أجزاء من الثانية مع الحفاظ على زمن انحراف ومسافة انتظار مقبولة.',
      'يناقش المقال محاكاة المرور عبر منصات مثل SUMO، واستراتيجيات موازنة الأسطول والتسعير الديناميكي وتأثيرها الفعلي على تقليل الاختناقات المرورية في المدن.'
    ],
    contentEn: [
      'Smart dynamic ride-pooling combines multiple passenger travel requests into shared vehicle routes to optimize fleet capacity and mitigate city congestion.',
      'Covers computational formulations for Dial-a-Ride problems (DARP), real-time spatio-temporal batching, SUMO simulations, and fleet rebalancing.'
    ],
    tags: ['أنظمة_ذكية', 'نقل_ذكي', 'ذكاء_اصطناعي', 'مشاركة_الرحلات', 'توجيه_المسارات', 'مدن_ذكية'],
    tagsEn: ["Smart Systems", "Smart Mobility", "Artificial Intelligence", "Ride-Pooling", "Route Optimization", "Smart Cities"],
    initialLikes: 245,
    initialComments: []
  },
  {
    id: 'ai-agent-benchmark-zeros-vs-opens',
    slug: 'ai-agent-benchmark-zeros-vs-opens',
    title: 'مقارنة معيارية بين الوكلاء الذكيين ZeroClaw وOpenClaw: منهجية التقييم والنتائج',
    titleEn: 'Benchmarking AI Agents: ZeroClaw vs OpenClaw — Methodology and Results',
    seoTitle: 'ZeroClaw أم OpenClaw؟ مقارنة معيارية لوكلاء الذكاء الاصطناعي',
    metaDescription: 'مقارنة معيارية بين وكيلي الذكاء الاصطناعي ZeroClaw وOpenClaw: منهجية الاختبار والمهام ومؤشرات الأداء، ومتى تختار كل وكيل في عملك اليومي.',
    seoTitleEn: 'ZeroClaw vs OpenClaw: Benchmarking AI Agents',
    metaDescriptionEn: 'A fair benchmark of ZeroClaw and OpenClaw on realistic tasks: the test method, the results, and the differences that matter when choosing a daily agent.',
    category: 'ذكاء اصطناعي',
    categoryEn: 'Artificial Intelligence',
    categoryColor: '#a855f7',
    image: '/images/articles/ai-agent-benchmark-zeros-vs-opens.jpg',
    publishDate: '6 أكتوبر 2026',
    publishDateEn: 'Oct 6, 2026',
    publishedAt: '2026-10-06',
    readTime: '14 دقيقة قراءة',
    readTimeEn: '14 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'كيف نقيس أداء وكلاء الذكاء الاصطناعي بموضوعية؟ منهجية عملية لبناء مقارنة معيارية عادلة بين ZeroClaw وOpenClaw عبر مهام واقعية، وتحليل الفروق التي تهم فعلياً عند اختيار وكيل للعمل اليومي.',
    excerptEn: 'How do we measure AI agent performance objectively? A practical methodology for building a fair benchmark comparing ZeroClaw and OpenClaw on realistic tasks, and analyzing the differences that actually matter when picking a daily-driver agent.',
    content: [
      'انتشرت وكلاء الذكاء الاصطناعي (AI Agents) بسرعة كبيرة، لكن معظم المقارنات المتاحة تظل انطباعية: تجربة سريعة هنا وحكم عام هناك.',
      'تقدم هذه الدراسة منهجية معيارية منظمة لمقارنة وكيلين منفتحين هما ZeroClaw وOpenClaw عبر مهام واقعية متدرجة الصعوبة، مع تعريف صريح لمؤشرات القياس وشروط التشغيل.',
      'الخلاصة العملية ليست أن وكيل "أفضل" من الآخر بشكل مطلق، بل أن لكل منهما مناطق قوة تظهر بوضوح عند قياس النجاح على المهام، وزمن الإنجاز، واستقرار السلوك عبر التكرارات.'
    ],
    contentEn: [
      'AI agents have spread fast, yet most available comparisons remain impressionistic: a quick trial here, a sweeping verdict there.',
      'This study lays out a structured benchmarking methodology for comparing two open agents, ZeroClaw and OpenClaw, across realistic tasks of escalating difficulty, with explicit metrics and run conditions.',
      'The practical takeaway is not that one agent is absolutely better, but that each has strength zones that become clear when measuring task success, completion time, and behavioral stability across repeated runs.'
    ],
    tags: ['وكلاء_الذكاء_الاصطناعي', 'ZeroClaw', 'OpenClaw', 'مقارنة_معيارية', 'أتمتة'],
    tagsEn: ['AI Agents', 'ZeroClaw', 'OpenClaw', 'Benchmarking', 'Automation'],
    initialLikes: 168,
    initialComments: []
  },
  {
    id: 'ai-robotics-project-ideas',
    slug: 'ai-robotics-project-ideas',
    title: 'أفكار مشاريع ذكاء اصطناعي وروبوتات مع أمثلة منفذة',
    titleEn: 'AI and Robotics Project Ideas with Built Examples',
    seoTitle: 'أفكار مشاريع ذكاء اصطناعي وروبوتات مع أمثلة منفذة',
    metaDescription: 'أفكار مشاريع أكاديمية في الذكاء الاصطناعي والروبوتات والتطبيقات، مصنفة حسب المجال والمستوى، ولكل فكرة مثال منفذ مع أدواته ونصائح لاختيار الفكرة المناسبة.',
    seoTitleEn: 'AI and Robotics Project Ideas with Built Examples',
    metaDescriptionEn: 'Academic project ideas in AI, robotics and apps, grouped by field and level, each with a built example, its tools, and tips for choosing the right idea.',
    category: 'ذكاء اصطناعي',
    categoryEn: 'Artificial Intelligence',
    categoryColor: '#a855f7',
    image: '/images/articles/ai-robotics-project-ideas-2.jpg',
    publishDate: '11 ديسمبر 2026',
    publishDateEn: 'Dec 11, 2026',
    publishedAt: '2026-12-11',
    readTime: '6 دقيقة قراءة',
    readTimeEn: '6 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'اختيار فكرة المشروع الأكاديمي قرار يحدد شكل مرحلة كاملة من تعلمك: كم ستتعلم، وكم سيأخذ منك من وقت، وإلى أي نظام يعمل ستصل.',
    excerptEn: 'Choosing an academic project idea shapes a whole stage of your learning: how much you learn, how much time it takes, and what you end up with as a working system.',
    content: [
      'اختيار فكرة المشروع الأكاديمي قرار يحدد شكل مرحلة كاملة من تعلمك: كم ستتعلم، وكم سيأخذ منك من وقت، وإلى أي نظام يعمل ستصل.',
      'أفكار مشاريع أكاديمية في الذكاء الاصطناعي والروبوتات والتطبيقات، مصنفة حسب المجال والمستوى، ولكل فكرة مثال منفذ مع أدواته ونصائح لاختيار الفكرة المناسبة.'
    ],
    contentEn: [
      'Choosing an academic project idea shapes a whole stage of your learning: how much you learn, how much time it takes, and what you end up with as a working system.',
      'Academic project ideas in AI, robotics and apps, grouped by field and level, each with a built example, its tools, and tips for choosing the right idea.'
    ],
    tags: ['الذكاء_الاصطناعي', 'الروبوتات', 'الرؤية_الحاسوبية', 'مشاريع_أكاديمية'],
    tagsEn: ['Artificial Intelligence', 'Robotics', 'Computer Vision', 'Academic Projects'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'yolo-object-detection-guide',
    slug: 'yolo-object-detection-guide',
    title: 'ما هو YOLO؟ شرح كشف الأجسام وتدريب نموذج على بياناتك',
    titleEn: 'What Is YOLO? Object Detection Explained and Custom Training',
    seoTitle: 'ما هو YOLO؟ شرح كشف الأجسام وتدريب نموذج على بياناتك',
    metaDescription: 'شرح YOLO لكشف الأجسام: كيف يعمل، وكيف تجهز بياناتك وتدرب نموذجًا وتقيّمه بمقاييس mAP وPrecision وRecall، مع أمثلة من مشاريع منفذة بالرؤية الحاسوبية.',
    seoTitleEn: 'What Is YOLO? Object Detection Explained and Custom Training',
    metaDescriptionEn: 'YOLO object detection explained: how it works, how to prepare data, train a custom model and read mAP, precision and recall, with real vision projects.',
    category: 'رؤية حاسوبية',
    categoryEn: 'Computer Vision',
    categoryColor: '#ec4899',
    image: '/images/articles/yolo-object-detection-guide-2.jpg',
    publishDate: '11 ديسمبر 2026',
    publishDateEn: 'Dec 11, 2026',
    publishedAt: '2026-12-11',
    readTime: '4 دقيقة قراءة',
    readTimeEn: '4 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'YOLO من أشهر نماذج كشف الأجسام في الرؤية الحاسوبية، ويستخدم في مشاريع المراقبة والتعليم والصحة والصناعة.',
    excerptEn: 'YOLO is one of the best-known object detection models in computer vision, used in projects for surveillance, education, health and industry.',
    content: [
      'YOLO من أشهر نماذج كشف الأجسام في الرؤية الحاسوبية، ويستخدم في مشاريع المراقبة والتعليم والصحة والصناعة.',
      'شرح YOLO لكشف الأجسام: كيف يعمل، وكيف تجهز بياناتك وتدرب نموذجًا وتقيّمه بمقاييس mAP وPrecision وRecall، مع أمثلة من مشاريع منفذة بالرؤية الحاسوبية.'
    ],
    contentEn: [
      'YOLO is one of the best-known object detection models in computer vision, used in projects for surveillance, education, health and industry.',
      'YOLO object detection explained: how it works, how to prepare data, train a custom model and read mAP, precision and recall, with real vision projects.'
    ],
    tags: ['رؤية_حاسوبية', 'YOLO', 'كشف_الأجسام', 'Ultralytics', 'تدريب_النماذج'],
    tagsEn: ['Computer Vision', 'YOLO', 'Object Detection', 'Ultralytics', 'Model Training'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'face-recognition-attendance-system',
    slug: 'face-recognition-attendance-system',
    title: 'نظام الحضور بالتعرف على الوجه: كيف يعمل وكيف يكشف الانتحال',
    titleEn: 'How Face Recognition Attendance Works, with Anti-Spoofing',
    seoTitle: 'نظام الحضور بالتعرف على الوجه: كيف يعمل وكيف يكشف الانتحال',
    metaDescription: 'كيف يعمل نظام الحضور بالتعرف على الوجه: كشف الوجه واستخراج البصمة والمطابقة والتقارير، ولماذا يحتاج كشف الانتحال بالصور والشاشات، مع أمثلة منفذة.',
    seoTitleEn: 'How Face Recognition Attendance Works, with Anti-Spoofing',
    metaDescriptionEn: 'How face recognition attendance systems work: detection, face embeddings, matching and reports, why they need anti-spoofing, and examples of systems we built.',
    category: 'رؤية حاسوبية',
    categoryEn: 'Computer Vision',
    categoryColor: '#ec4899',
    image: '/images/articles/face-recognition-attendance-system-2.jpg',
    publishDate: '11 ديسمبر 2026',
    publishDateEn: 'Dec 11, 2026',
    publishedAt: '2026-12-11',
    readTime: '4 دقيقة قراءة',
    readTimeEn: '4 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'تسجيل الحضور بالورق أو بالبطاقات يأخذ وقتًا ويسمح بالتلاعب، لذلك أصبحت أنظمة الحضور بالتعرف على الوجه من أكثر مشاريع الذكاء الاصطناعي طلبًا في المؤسسات والشركات.',
    excerptEn: 'Taking attendance on paper or with cards takes time and invites cheating, which is why face recognition attendance systems have become one of the most requested AI projects at…',
    content: [
      'تسجيل الحضور بالورق أو بالبطاقات يأخذ وقتًا ويسمح بالتلاعب، لذلك أصبحت أنظمة الحضور بالتعرف على الوجه من أكثر مشاريع الذكاء الاصطناعي طلبًا في المؤسسات والشركات.',
      'كيف يعمل نظام الحضور بالتعرف على الوجه: كشف الوجه واستخراج البصمة والمطابقة والتقارير، ولماذا يحتاج كشف الانتحال بالصور والشاشات، مع أمثلة منفذة.'
    ],
    contentEn: [
      'Taking attendance on paper or with cards takes time and invites cheating, which is why face recognition attendance systems have become one of the most requested AI projects at…',
      'How face recognition attendance systems work: detection, face embeddings, matching and reports, why they need anti-spoofing, and examples of systems we built.'
    ],
    tags: ['رؤية_حاسوبية', 'التعرف_على_الوجه', 'الانتحال', 'FaceNet', 'أنظمة_الحضور'],
    tagsEn: ['Computer Vision', 'Face Recognition', 'Anti-Spoofing', 'FaceNet', 'Attendance Systems'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'arduino-vs-esp32',
    slug: 'arduino-vs-esp32',
    title: 'Arduino أم ESP32؟ الفرق بينهما ومتى تختار كل لوحة',
    titleEn: 'Arduino vs ESP32: Key Differences and Which Board to Choose',
    seoTitle: 'Arduino أم ESP32؟ الفرق بينهما ومتى تختار كل لوحة',
    metaDescription: 'مقارنة عملية بين Arduino Uno وESP32: المعالج والذاكرة والجهد وWi-Fi وBluetooth والطاقة، ومتى تختار كل لوحة لمشروعك مع أمثلة من مشاريع منفذة.',
    seoTitleEn: 'Arduino vs ESP32: Key Differences and Which Board to Choose',
    metaDescriptionEn: 'A practical Arduino Uno vs ESP32 comparison: CPU, memory, voltage, Wi-Fi, Bluetooth and power, plus when to choose each board, with real project examples.',
    category: 'أنظمة مدمجة',
    categoryEn: 'Embedded Systems',
    categoryColor: '#f97316',
    image: '/images/articles/arduino-vs-esp32-2.jpg',
    publishDate: '11 ديسمبر 2026',
    publishDateEn: 'Dec 11, 2026',
    publishedAt: '2026-12-11',
    readTime: '4 دقيقة قراءة',
    readTimeEn: '4 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'من أكثر الأسئلة التي تصلنا من الطلاب قبل البدء بمشروع إلكترونيات: هل أستخدم Arduino Uno أم ESP32؟',
    excerptEn: 'One of the questions students ask us most before starting an electronics project is: should I use an Arduino Uno or an ESP32?',
    content: [
      'من أكثر الأسئلة التي تصلنا من الطلاب قبل البدء بمشروع إلكترونيات: هل أستخدم Arduino Uno أم ESP32؟',
      'مقارنة عملية بين Arduino Uno وESP32: المعالج والذاكرة والجهد وWi-Fi وBluetooth والطاقة، ومتى تختار كل لوحة لمشروعك مع أمثلة من مشاريع منفذة.'
    ],
    contentEn: [
      'One of the questions students ask us most before starting an electronics project is: should I use an Arduino Uno or an ESP32?',
      'A practical Arduino Uno vs ESP32 comparison: CPU, memory, voltage, Wi-Fi, Bluetooth and power, plus when to choose each board, with real project examples.'
    ],
    tags: ['أنظمة_مدمجة', 'Arduino', 'ESP32', 'إلكترونيات', 'متحكمات_دقيقة'],
    tagsEn: ['Embedded Systems', 'Arduino', 'ESP32', 'Electronics', 'Microcontrollers'],
    initialLikes: 0,
    initialComments: []
  },
  {
    id: 'arduino-projects-for-beginners',
    slug: 'arduino-projects-for-beginners',
    title: 'مشاريع أردوينو للمبتدئين: 10 أفكار من السهل إلى الروبوت',
    titleEn: 'Arduino Projects for Beginners: 10 Ideas from LEDs to Robots',
    seoTitle: 'مشاريع أردوينو للمبتدئين: 10 أفكار من السهل إلى الروبوت',
    metaDescription: 'عشرة مشاريع أردوينو للمبتدئين مرتبة من الأسهل إلى الأصعب، من إضاءة LED والحساسات إلى سيارة روبوت بـ Bluetooth، مع القطع والمهارة التي يعلمها كل مشروع.',
    seoTitleEn: 'Arduino Projects for Beginners: 10 Ideas from LEDs to Robots',
    metaDescriptionEn: 'Ten Arduino projects for beginners, ordered from easiest to hardest, from blinking an LED and reading sensors to a Bluetooth robot car, with parts and skills.',
    category: 'أنظمة مدمجة',
    categoryEn: 'Embedded Systems',
    categoryColor: '#f97316',
    image: '/images/articles/arduino-projects-for-beginners-2.jpg',
    publishDate: '11 ديسمبر 2026',
    publishDateEn: 'Dec 11, 2026',
    publishedAt: '2026-12-11',
    readTime: '4 دقيقة قراءة',
    readTimeEn: '4 min read',
    author: ARTICLE_AUTHOR,
    excerpt: 'أفضل طريقة لتعلم أردوينو (Arduino) هي أن تبني مشاريع أردوينو صغيرة، كل مشروع يضيف مهارة واحدة جديدة.',
    excerptEn: 'The best way to learn Arduino is to build small Arduino projects, each one adding a single new skill.',
    content: [
      'أفضل طريقة لتعلم أردوينو (Arduino) هي أن تبني مشاريع أردوينو صغيرة، كل مشروع يضيف مهارة واحدة جديدة.',
      'عشرة مشاريع أردوينو للمبتدئين مرتبة من الأسهل إلى الأصعب، من إضاءة LED والحساسات إلى سيارة روبوت بـ Bluetooth، مع القطع والمهارة التي يعلمها كل مشروع.'
    ],
    contentEn: [
      'The best way to learn Arduino is to build small Arduino projects, each one adding a single new skill.',
      'Ten Arduino projects for beginners, ordered from easiest to hardest, from blinking an LED and reading sensors to a Bluetooth robot car, with parts and skills.'
    ],
    tags: ['أنظمة_مدمجة', 'Arduino', 'إلكترونيات', 'مشاريع_للمبتدئين', 'حساسات'],
    tagsEn: ['Embedded Systems', 'Arduino', 'Electronics', 'Beginner Projects', 'Sensors'],
    initialLikes: 0,
    initialComments: []
  },
];

export const blogCategories = [
  { id: 'all', name: 'الكل', nameEn: 'All' },
  { id: 'web', name: 'تصميم المواقع', nameEn: 'Web Development' },
  { id: 'accounting', name: 'برامج المحاسبة', nameEn: 'Accounting Software' },
  { id: 'custom', name: 'البرمجيات المخصصة', nameEn: 'Custom Software' },
  { id: 'mobile', name: 'تطبيقات الجوال', nameEn: 'Mobile Apps' },
  { id: 'ai', name: 'ذكاء اصطناعي', nameEn: 'Artificial Intelligence' },
  { id: 'vision', name: 'رؤية حاسوبية', nameEn: 'Computer Vision' },
  { id: 'iot', name: 'إنترنت الأشياء', nameEn: 'Internet of Things' },
  { id: 'networks', name: 'اتصالات وشبكات', nameEn: 'Networks & Telecom' },
  { id: 'embedded', name: 'أنظمة مدمجة', nameEn: 'Embedded Systems' },
  { id: 'mobility', name: 'أنظمة ذكية ونقل', nameEn: 'Smart Mobility & AI' },
  { id: 'transformation', name: 'التحول الرقمي', nameEn: 'Digital Transformation' },
  { id: 'recommender', name: 'أنظمة التوصية', nameEn: 'Recommender Systems' },
  { id: 'architecture', name: 'معمارية النظم', nameEn: 'Systems Architecture' },
  { id: 'nlp', name: 'معالجة اللغات الطبيعية', nameEn: 'NLP & LLMs' }
];

