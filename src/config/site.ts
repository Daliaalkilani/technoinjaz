export const SITE_URL = 'https://technoenjaz.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const LOADER_MODE: 'home-first-visit' | 'always' | 'off' = 'home-first-visit';

export const ORG = {
  nameAr: 'تكنو إنجاز',
  nameEn: 'Techno Enjaz',
  logo: `${SITE_URL}/images/brand/techno-logo.png`,
  telephone: '+963958794195',
  email: 'info@technoenjaz.com',
  instagram: 'https://instagram.com/TECHNO_ENJAZ',
  linkedin: 'https://www.linkedin.com/company/145607548/',
  whatsapp: 'https://wa.me/963958794195',
  /** Official profiles of the company (Organization.sameAs). Add the Google Business
   *  Profile and Gulf directory listings here once they exist:
   *  matching profiles are how Google and AI answer engines confirm the entity. */
  sameAs: [
    'https://instagram.com/TECHNO_ENJAZ',
    'https://www.facebook.com/profile.php?id=100094977108171',
    'https://www.linkedin.com/company/145607548/'
  ],
  address: {
    // Same address as the contact page, FAQ and Google Business Profile (owner, 2026-12-03).
    streetAddress: 'ساحة العاصي، بناء الخاني، بجوار أفران السلام، الطابق الرابع',
    addressLocality: 'حماة',
    addressRegion: 'حماة',
    addressCountry: 'SY',
  },
  addressEn: {
    streetAddress: 'Al-Assi Square, Al-Khani Building, next to Al-Salam Bakeries, 4th Floor',
    addressLocality: 'Hama',
    addressRegion: 'Hama Governorate'
  },
  geo: { latitude: 35.128992, longitude: 36.754001 },
  hasMap: "https://www.google.com/maps/place/35%C2%B007'44.4%22N+36%C2%B045'14.4%22E/@35.1289918,36.7561901,17z",
  descriptionAr: 'مكتب هندسي وشركة برمجة متخصصة في تصميم المواقع، برامج المحاسبة وأنظمة ERP، تطبيقات الجوال، البرمجيات المخصصة، إنترنت الأشياء، وحلول الذكاء الاصطناعي، يخدم الشركات في السعودية والخليج والوطن العربي عن بُعد من مقره في حماة، سوريا.',
  descriptionEn: 'Engineering office and software company specializing in website design, accounting software and ERP, mobile apps, custom software, IoT and AI solutions, serving companies in Saudi Arabia, the Gulf and the Arab world remotely from its base in Hama, Syria.',
} as const;

/** Founder's public profiles — Person.sameAs in JSON-LD and the article author card. */
export const ABDULGHANI_SOCIALS = {
  email: 'info@abdalgani.com',
  facebook: 'https://www.facebook.com/share/19ZeJgTRzk/',
  instagram: 'https://www.instagram.com/abdalgani_h1/',
  x: 'https://x.com/Abdalganih2',
  github: 'https://github.com/abdalganih1',
  telegram: 'https://t.me/abdalganih',
  whatsapp: 'https://wa.me/963958794195',
} as const;

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;
