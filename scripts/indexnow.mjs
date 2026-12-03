#!/usr/bin/env node
// IndexNow: tells Bing (which feeds ChatGPT search and Copilot), Yandex, Naver and Seznam
// that pages were added or changed, so they are crawled within minutes instead of days.
// Run after every deploy:  npm run indexnow            (submits every URL in the live sitemap)
//                          npm run indexnow -- /services/website-design /articles/<slug>
// The key file public/2e688d55dadea9754c5dd3c81a2c3127.txt must stay deployed at the site root.

const SITE = 'https://technoenjaz.com';
const KEY = '2e688d55dadea9754c5dd3c81a2c3127';

async function sitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()).filter((u) => u.startsWith(SITE) && !/\.(jpe?g|png|webp|avif|mp4)$/i.test(u));
}

const args = process.argv.slice(2);
const urlList = args.length ? args.map((a) => (a.startsWith('http') ? a : SITE + (a.startsWith('/') ? a : `/${a}`))) : [...new Set(await sitemapUrls())];

for (let i = 0; i < urlList.length; i += 10000) {
  const batch = urlList.slice(i, i + 10000);
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: batch })
  });
  // 200 = accepted, 202 = accepted (key validation pending). 403 = key file not reachable yet.
  console.log(`IndexNow: ${batch.length} URLs → HTTP ${res.status}`);
  if (res.status >= 400) process.exitCode = 1;
}
