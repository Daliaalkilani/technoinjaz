import fs from 'node:fs';
import path from 'node:path';
import { getAllArticles } from '@/lib/content/articles';
import { getAllProjects } from '@/lib/content/projects';
import { projectReelsData } from '@/data/projectReelsData';
import { videosList } from '@/data/videosData';
import { teamMembers as team } from '@/data/teamData';
import { faqData } from '@/data/faqData';
import { ARTICLE_QA } from '@/data/qa/articles';
import { PROJECT_QA } from '@/data/qa/projects';
import { ORG, absoluteUrl } from '@/config/site';
import { memberProfileUrls } from '@/seo/schemas';
import { plainNameEn } from '@/seo/team';
import { SERVICES, SERVED_COUNTRIES } from '@/data/servicesData';

export const dynamic = 'force-static';

export async function GET() {
  const articles = getAllArticles();
  const projects = getAllProjects();

  let text = `# Techno Enjaz | ${ORG.nameAr} (Comprehensive Knowledge Base)

> ${ORG.descriptionAr}

## Identity
- Website: ${absoluteUrl('/')}
- Location: ${ORG.address.addressLocality}, ${ORG.address.addressCountry}
- Address: ${ORG.address.streetAddress}
- Phone: ${ORG.telephone}
- Email: ${ORG.email}
- Instagram: ${ORG.instagram}
- LinkedIn: ${ORG.linkedin}
- Serves (remotely): ${SERVED_COUNTRIES.map((c) => `${c.en} (${c.ar})`).join(', ')}

## Main Sections
- [الرئيسية](${absoluteUrl('/')})
- [الخدمات](${absoluteUrl('/services')})
- [المشاريع الهندسية](${absoluteUrl('/projects')})
- [المدونة الهندسية](${absoluteUrl('/articles')})
- [المشاريع الحية ومقاطع الفيديو](${absoluteUrl('/videos')})
- [مكتبة الملفات التقنية](${absoluteUrl('/library')})
- [الأسئلة الشائعة](${absoluteUrl('/faq')})
- [من نحن](${absoluteUrl('/about')})
- [اتصل بنا](${absoluteUrl('/contact')})

## Services (الخدمات)
` ;

  for (const svc of SERVICES) {
    text += `\n### ${svc.name.ar} — ${svc.name.en}\n`;
    text += `- AR: ${absoluteUrl('/services/' + svc.slug)}\n- EN: ${absoluteUrl('/en/services/' + svc.slug)}\n\n`;
    text += `${svc.lead.ar}\n\n${svc.lead.en}\n\n`;
    for (const o of svc.offers) text += `- ${o.title.ar} / ${o.title.en}: ${o.text.ar}\n`;
    text += `\n`;
    for (const f of svc.faqs) text += `**س: ${f.q.ar}**\nج: ${f.a.ar}\n\n`;
  }

  text += `
## Team Profiles
`;

  for (const m of team.filter((t) => t && !t.isPlaceholder) as NonNullable<(typeof team)[number]>[]) {
    const profiles = memberProfileUrls(m);
    const en = plainNameEn(m);
    text += `### ${m.name}${en ? ` (${en})` : ''} — ${m.role}\n- URL: ${absoluteUrl('/team/' + m.id)}\n`;
    if (m.roleEn) text += `- Role (EN): ${m.roleEn}\n`;
    if (m.specializationEn) text += `- Specialization: ${m.specialization} / ${m.specializationEn}\n`;
    text += `- Bio: ${(m.bio || m.shortBio || '').slice(0, 300)}\n`;
    if (m.bioEn) text += `- Bio (EN): ${m.bioEn.slice(0, 300)}\n`;
    const skills = [...new Set([...(m.skills ?? []), ...(m.skillsEn ?? [])])];
    if (skills.length) text += `- Skills: ${skills.join(', ')}\n`;
    if (m.locationEn) text += `- Location: ${m.location} / ${m.locationEn}\n`;
    if (profiles.length) text += `- Profiles: ${profiles.join(', ')}\n`;
    if (m.socials?.email) text += `- Email: ${m.socials.email}\n`;
    text += `\n`;
  }

  text += `
## Engineering Articles
`;

  for (const a of articles) {
    text += `### ${a.title}\n- URL: ${absoluteUrl('/articles/' + a.slug)}\n- Category: ${a.category} (${a.categoryEn})\n- Published: ${a.publishedAt}\n- Summary: ${a.metaDescription || a.excerpt}\n\n`;
    for (const qa of ARTICLE_QA[a.slug] ?? []) text += `Q: ${qa.q}\nA: ${qa.a}\n\n`;
  }

  text += `## Engineering Projects & Prototypes\n`;
  for (const p of projects) {
    const report = fs.existsSync(path.join(process.cwd(), 'public', 'docs', 'projects', `${p.slug}.pdf`)) ? `/docs/projects/${p.slug}.pdf` : p.pdfUrl;
    text += `### ${p.title}${p.titleEn ? ` (${p.titleEn})` : ''}\n- URL: ${absoluteUrl('/projects/' + p.slug)}\n- Category: ${p.categoryNameAr}${p.categoryNameEn ? ` / ${p.categoryNameEn}` : ''}\n`;
    if (p.tags?.length) text += `- Technologies & topics: ${[...new Set([...p.tags, ...(p.tagsEn ?? [])])].join(', ')}\n`;
    text += `- Overview: ${p.excerpt}\n`;
    if (p.excerptEn) text += `- Overview (EN): ${p.excerptEn}\n`;
    if (report) text += `- Project report (PDF): ${absoluteUrl(report)}\n`;
    text += `- Delivered by a team of students with technical assistance from Techno Enjaz.\n\n`;
    for (const qa of PROJECT_QA[p.slug] ?? []) text += `Q: ${qa.q}\nA: ${qa.a}\n\n`;
  }

  text += `## Leadership & Founder
### المهندس عبد الغني الحمدي (Eng. Abdalgani Alhamdi)
- **الصفة والدور**: مستشار في المشاريع الهندسية ومشاريع التخرج، مدرب في المجالات التقنية، وقائد ومؤسس فريق «تكنو إنجاز».
- **شعار ومقولة**: «التغيير يبدأ من الداخل، ابدأ بنفسك ثم غيّر العالم»
- **الرؤية (Vision)**: تكوين مجتمع مترابط ومستقل ذو كفاءة عالية.
- **الرسالة (Mission)**: التطور والتقدم العلمي والعملي للرقي بجميع المجالات.
- **الأهداف (Goals)**: رفع الوعي للأشخاص الطموحين ومتابعتهم عن طريق استقطاب مشاريع وتدريبهم بها.
- **الدرجات العلمية والشهادات**:
  - ماجستير في هندسة التحكم والأتمتة - جامعة حلب (قيد الدراسة).
  - بكالوريوس في هندسة التحكم الآلي والحواسيب - جامعة البعث.
  - شهادة الباسل للمرتبة الأولى للتفوق الدراسي (السنة الرابعة).
- **الإنجازات والجوائز**:
  - المركز السادس ضمن مسابقة «تميّز للإبداع والاختراع» على مستوى القطر السوري.
  - إنجاز والإشراف على أكثر من 1000 مشروع تقني وتخرج خلال السنوات الخمس الماضية.
- **مجالات التدريب والدورات المقدمة**:
  - برمجة لوحات الأردوينو والمتحكمات الدقيقة (Arduino Microcontrollers).
  - الروبوتات المتنقلة والروبوتيك وأنظمة الملاحة الذكية (Mobile Robotics).
  - أنظمة التحكم الصناعي والأتمتة ودوائر الـ PLC (Industrial Control Systems).
  - إدارة وتطوير وهيكلة المشاريع الهندسية (Engineering Project Management).
- **المشورة الهندسية**: يقدم الدعم والمشورة الفنية للطلاب والمهندسين في مشاريع التخرج، وتطوير المهارات في البرمجة والروبوتيك والتحكم.
- **الملف التعريفي**: ${absoluteUrl('/team/abdulghani')}
- **الحسابات**: X https://x.com/Abdalganih2 · GitHub https://github.com/abdalganih1 · Facebook https://www.facebook.com/share/19ZeJgTRzk/ · Instagram https://www.instagram.com/abdalgani_h1/ · Telegram https://t.me/abdalganih · البريد info@abdalgani.com

## Live Platforms\n`;
  for (const r of projectReelsData) {
    text += `### ${r.title}\n- Demo URL: ${r.liveUrl}\n- Category: ${r.category}\n- Description: ${r.description}\n\n`;
  }

  text += `## Engineering Videos\n`;
  for (const v of videosList) {
    text += `### ${v.title} (${v.titleEn})\n- Watch: ${v.youtubeUrl} · On site: ${absoluteUrl('/videos')} · Video file: ${absoluteUrl(`/videos/${v.id}.mp4`)}\n- Duration: ${v.duration} · Published: ${v.uploadDate} · Topic: ${v.tag} / ${v.tagEn}\n- Description: ${v.description}\n- Description (EN): ${v.descriptionEn}\n\n`;
  }

  text += `## Frequently Asked Questions (FAQ)\n`;
  for (const f of faqData) {
    text += `Q: ${f.question}\nA: ${f.answer}\n\n`;
  }

  text += `
## Website Credits
- تم تصميم وتطوير موقع تكنو إنجاز من قبل المهندسة داليا الكيلاني (Dalia Alkilani — https://www.instagram.com/dalia.alkilani/ · https://www.linkedin.com/in/dalia-al-kilani/) والمهندسة روان هبهاب (Rawan Habhab).
- The Techno Enjaz website was designed and developed by Dalia Alkilani and Rawan Habhab.
`;

  return new Response(text.trim(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8'
    }
  });
}
