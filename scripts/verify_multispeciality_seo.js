const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(process.cwd(), 'out');

const ALL_28_ROUTES = [
  { name: 'Home', url: '/', file: 'index.html', indexable: true },
  { name: 'About', url: '/about', file: 'about.html', indexable: true },
  { name: 'Services', url: '/services', file: 'services.html', indexable: true },
  { name: 'Doctors', url: '/doctors', file: 'doctors.html', indexable: true },
  { name: 'Emergency', url: '/emergency', file: 'emergency.html', indexable: true },
  { name: 'Contact', url: '/contact', file: 'contact.html', indexable: true },
  { name: 'Gallery', url: '/gallery', file: 'gallery.html', indexable: true },
  { name: 'Privacy Policy', url: '/privacy-policy', file: 'privacy-policy.html', indexable: true },
  { name: 'Director Profile', url: '/leadership/jiyaul-ansari', file: 'leadership/jiyaul-ansari.html', indexable: true },
  { name: 'General Medicine', url: '/services/general-medicine', file: 'services/general-medicine.html', indexable: true },
  { name: 'General Surgery', url: '/services/general-surgery', file: 'services/general-surgery.html', indexable: true },
  { name: 'Orthopaedic Surgery', url: '/services/orthopaedic-surgery', file: 'services/orthopaedic-surgery.html', indexable: true },
  { name: 'Laparoscopic Surgery', url: '/services/laparoscopic-surgery', file: 'services/laparoscopic-surgery.html', indexable: true },
  { name: 'Neurosurgery', url: '/services/neurosurgery', file: 'services/neurosurgery.html', indexable: true },
  { name: 'Hospital Pharmacy', url: '/services/pharmacy', file: 'services/pharmacy.html', indexable: true },
  { name: 'Critical Care (ICU)', url: '/services/critical-care', file: 'services/critical-care.html', indexable: true },
  { name: 'Inpatient Care', url: '/services/inpatient-care', file: 'services/inpatient-care.html', indexable: true },
  { name: 'Dr. Parwej Alam', url: '/doctors/dr-parwej-alam', file: 'doctors/dr-parwej-alam.html', indexable: true },
  { name: 'Dr. Rahbar Bharti', url: '/doctors/dr-rahbar-bharti', file: 'doctors/dr-rahbar-bharti.html', indexable: true },
  { name: 'Dr. Sushil Singh', url: '/doctors/dr-sushil-singh', file: 'doctors/dr-sushil-singh.html', indexable: true },
  { name: 'Dr. Chandan Kumar', url: '/doctors/dr-chandan-kumar', file: 'doctors/dr-chandan-kumar.html', indexable: true },
  { name: 'Dr. Shalini Ekka', url: '/doctors/dr-shalini-ekka', file: 'doctors/dr-shalini-ekka.html', indexable: true },
  { name: 'Dr. Ashish Pal', url: '/doctors/dr-ashish-pal', file: 'doctors/dr-ashish-pal.html', indexable: true },
  { name: 'Dr. Mujtaba Ahmad', url: '/doctors/dr-mujtaba-ahmad', file: 'doctors/dr-mujtaba-ahmad.html', indexable: true },
  { name: 'Dr. Swati Lal', url: '/doctors/dr-swati-lal', file: 'doctors/dr-swati-lal.html', indexable: true },
  { name: 'Dr. Deepak Kumar', url: '/doctors/dr-deepak-kumar', file: 'doctors/dr-deepak-kumar.html', indexable: true },
  { name: 'Dr. Ravi Ranjan', url: '/doctors/dr-ravi-ranjan', file: 'doctors/dr-ravi-ranjan.html', indexable: true },
  { name: 'Reviews', url: '/reviews', file: 'reviews.html', indexable: false },
];

const DEVANAGARI_RE = /[\u0900-\u097F]/;

let failures = [];
const seenTitles = new Map();
const seenCanonicals = new Map();

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

for (const route of ALL_28_ROUTES) {
  const fullPath = path.join(OUT_DIR, route.file);
  if (!fs.existsSync(fullPath)) {
    failures.push(`[MISSING] ${route.url} -> ${fullPath}`);
    continue;
  }
  const html = fs.readFileSync(fullPath, 'utf8');

  // 1. Check no pending secret strings leak into public HTML
  if (html.includes('2035600207')) {
    failures.push(`[LEAK] ${route.url} contains pending registration number 2035600207`);
  }

  // 2. Check deprecated imagery removed on key pages
  const noDeprecatedImgs = ['/', '/about', '/services', '/emergency', '/services/general-medicine', '/services/critical-care', '/services/inpatient-care'];
  if (noDeprecatedImgs.includes(route.url)) {
    if (html.includes('service-emergency.webp') || html.includes('service-general-medicine.webp')) {
      failures.push(`[IMAGERY] ${route.url} still references deprecated service-emergency.webp or service-general-medicine.webp`);
    }
  }
  if (route.url === '/about' && html.includes('gallery-staircase.webp')) {
    failures.push(`[IMAGERY] /about still references gallery-staircase.webp`);
  }

  // 3. Check headings (h1-h4) and pill/button CTA text inside <main> for accidental Devanagari
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const mainHtml = mainMatch ? mainMatch[1] : html;
  const headingMatches = [...mainHtml.matchAll(/<(h[1-4])\b[^>]*>([\s\S]*?)<\/\1>/gi)];
  for (const [, tag, inner] of headingMatches) {
    const text = stripTags(inner);
    if (DEVANAGARI_RE.test(text)) {
      if (!(route.url === '/' && tag.toLowerCase() === 'h1' && text.includes('आपकी सेहत'))) {
        failures.push(`[DEVANAGARI_HEADING] ${route.url} <${tag}>: "${text}"`);
      }
    }
  }
  const btnMatches = [...mainHtml.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)];
  for (const [, inner] of btnMatches) {
    const text = stripTags(inner);
    if (DEVANAGARI_RE.test(text)) {
      failures.push(`[DEVANAGARI_BUTTON] ${route.url} <button>: "${text}"`);
    }
  }

  // 4. Title, meta description, canonical, single h1 checks
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1].trim() : '';
  if (!title) {
    failures.push(`[SEO_TITLE] ${route.url} missing <title>`);
  } else if (route.indexable) {
    if (seenTitles.has(title)) {
      failures.push(`[DUPLICATE_TITLE] ${route.url} duplicates title of ${seenTitles.get(title)}: "${title}"`);
    }
    seenTitles.set(title, route.url);
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    failures.push(`[SEO_DESC] ${route.url} missing meta description`);
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonMatch || !canonMatch[1].trim()) {
    failures.push(`[SEO_CANONICAL] ${route.url} missing canonical link`);
  } else if (route.indexable) {
    const canon = canonMatch[1].trim();
    if (seenCanonicals.has(canon)) {
      failures.push(`[DUPLICATE_CANONICAL] ${route.url} duplicates canonical of ${seenCanonicals.get(canon)}: ${canon}`);
    }
    seenCanonicals.set(canon, route.url);
  }

  const h1Count = [...mainHtml.matchAll(/<h1\b/gi)].length;
  if (h1Count !== 1) {
    failures.push(`[H1_COUNT] ${route.url} has ${h1Count} <h1> elements inside <main> (expected 1)`);
  }

  // 5. JSON-LD syntax validation on all routes
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  for (let i = 0; i < ldMatches.length; i++) {
    try {
      const parsed = JSON.parse(ldMatches[i][1]);
      if (route.url === '/' && parsed['@type'] === 'Hospital') {
        const specs = parsed.medicalSpecialty || [];
        const invalidSpecs = specs.filter((s) => typeof s !== 'string' || !s.startsWith('https://schema.org/'));
        if (invalidSpecs.length > 0) {
          failures.push(`[SCHEMA_SPECIALTY] Invalid Schema.org medicalSpecialty URI: ${invalidSpecs.join(', ')}`);
        }
        const depts = (parsed.department || []).map((d) => d.name);
        if (!depts.some((n) => n.includes('Intensive Care Unit'))) {
          failures.push(`[SCHEMA_DEPT] Hospital schema missing Intensive Care Unit department`);
        }
        if (!depts.some((n) => n.includes('Inpatient Ward'))) {
          failures.push(`[SCHEMA_DEPT] Hospital schema missing Inpatient Ward department`);
        }
        if (depts.some((n) => /x-?ray/i.test(n))) {
          failures.push(`[SCHEMA_XRAY] External X-ray must not appear as Hospital department`);
        }
      }
    } catch (err) {
      failures.push(`[SCHEMA_JSON] ${route.url} script #${i + 1} invalid JSON-LD: ${err.message}`);
    }
  }
}

// 6. Sitemap check
const sitemapPath = path.join(OUT_DIR, 'sitemap.xml');
let sitemapLocs = [];
if (!fs.existsSync(sitemapPath)) {
  failures.push('[SITEMAP] out/sitemap.xml missing');
} else {
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  sitemapLocs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (sitemapLocs.length !== 27) {
    failures.push(`[SITEMAP_COUNT] Expected 27 URLs in sitemap.xml, found ${sitemapLocs.length}`);
  }
  if (!sitemapLocs.some((u) => u.endsWith('/services/critical-care'))) {
    failures.push('[SITEMAP] Missing /services/critical-care');
  }
  if (!sitemapLocs.some((u) => u.endsWith('/services/inpatient-care'))) {
    failures.push('[SITEMAP] Missing /services/inpatient-care');
  }
  if (sitemapLocs.some((u) => u.endsWith('/reviews'))) {
    failures.push('[SITEMAP] /reviews should not appear in sitemap.xml');
  }
}

// 7. Robots check
const robotsPath = path.join(OUT_DIR, 'robots.txt');
let robotsContent = '';
if (!fs.existsSync(robotsPath)) {
  failures.push('[ROBOTS] out/robots.txt missing');
} else {
  robotsContent = fs.readFileSync(robotsPath, 'utf8').trim();
}

console.log(`Routes checked: ${ALL_28_ROUTES.length}/28`);
console.log(`Sitemap URLs: ${sitemapLocs.length}`);
console.log(`Unique indexable titles: ${seenTitles.size}/27`);
console.log(`Unique indexable canonicals: ${seenCanonicals.size}/27`);
console.log(`robots.txt:\n${robotsContent}`);
console.log(`---`);
if (failures.length > 0) {
  console.error(`FAILURES (${failures.length}):`);
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
} else {
  console.log('ALL 28-ROUTE SEO, SCHEMA, IMAGERY, AND SITEMAP CHECKS PASSED!');
}
