const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');

const routes = [
  // 8 Core Pages
  { name: 'Homepage', path: '/', file: 'index.html' },
  { name: 'About', path: '/about', file: 'about.html' },
  { name: 'Services', path: '/services', file: 'services.html' },
  { name: 'Doctors', path: '/doctors', file: 'doctors.html' },
  { name: 'Emergency', path: '/emergency', file: 'emergency.html' },
  { name: 'Gallery', path: '/gallery', file: 'gallery.html' },
  { name: 'Contact', path: '/contact', file: 'contact.html' },
  { name: 'Privacy Policy', path: '/privacy-policy', file: 'privacy-policy.html' },

  // 6 Service Detail Pages
  { name: 'General Medicine', path: '/services/general-medicine', file: 'services/general-medicine.html' },
  { name: 'General Surgery', path: '/services/general-surgery', file: 'services/general-surgery.html' },
  { name: 'Orthopaedic Surgery', path: '/services/orthopaedic-surgery', file: 'services/orthopaedic-surgery.html' },
  { name: 'Laparoscopic Surgery', path: '/services/laparoscopic-surgery', file: 'services/laparoscopic-surgery.html' },
  { name: 'Neurosurgery', path: '/services/neurosurgery', file: 'services/neurosurgery.html' },
  { name: 'Hospital Pharmacy', path: '/services/pharmacy', file: 'services/pharmacy.html' },

  // 7 Doctor Profile Pages
  { name: 'Dr. Parwej Alam', path: '/doctors/dr-parwej-alam', file: 'doctors/dr-parwej-alam.html' },
  { name: 'Dr. Rahbar Bharti', path: '/doctors/dr-rahbar-bharti', file: 'doctors/dr-rahbar-bharti.html' },
  { name: 'Dr. Sushil Singh', path: '/doctors/dr-sushil-singh', file: 'doctors/dr-sushil-singh.html' },
  { name: 'Dr. Chandan Kumar', path: '/doctors/dr-chandan-kumar', file: 'doctors/dr-chandan-kumar.html' },
  { name: 'Dr. Shalini Ekka', path: '/doctors/dr-shalini-ekka', file: 'doctors/dr-shalini-ekka.html' },
  { name: 'Dr. Deepak Kumar', path: '/doctors/dr-deepak-kumar', file: 'doctors/dr-deepak-kumar.html' },
  { name: 'Dr. Ravi Ranjan', path: '/doctors/dr-ravi-ranjan', file: 'doctors/dr-ravi-ranjan.html' },
];

const devanagariRegex = /[\u0900-\u097F]/;
const devanagariWordRegex = /[\u0900-\u097F]+/g;
const englishWordRegex = /[a-zA-Z0-9]+/g;

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

const results = [];

routes.forEach((route) => {
  const filePath = path.join(outDir, route.file);
  if (!fs.existsSync(filePath)) {
    results.push({
      ...route,
      error: `File not found: ${filePath}`,
    });
    return;
  }

  const rawHtml = fs.readFileSync(filePath, 'utf-8');

  // Extract <main> ... </main> or <body>
  let mainContent = rawHtml;
  const mainMatch = rawHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  if (mainMatch) {
    mainContent = mainMatch[1];
  }

  // Remove scripts, styles, SVGs, noscript
  const cleanMain = mainContent
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<svg[^>]*>[\s\S]*?<\/svg>/gi, '')
    .replace(/<noscript[^>]*>[\s\S]*?<\/noscript>/gi, '');

  // 1. Audit Functional Headings (h1, h2, h3, h4)
  const headingMatches = cleanMain.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/gi) || [];
  const hindiHeadings = [];

  headingMatches.forEach((h) => {
    const text = stripTags(h);
    // Allow verbatim brand headline on Homepage Hero: "आपकी सेहत, हमारी ज़िम्मेदारी।"
    if (route.path === '/' && text.includes('आपकी सेहत') && text.includes('हमारी ज़िम्मेदारी')) {
      return;
    }
    if (devanagariRegex.test(text)) {
      hindiHeadings.push(text);
    }
  });

  // 2. Audit Buttons & CTAs
  // Check <button> elements and <a> elements styled as buttons (rounded-full, rounded-xl/2xl with py- or px-)
  const buttonMatches = cleanMain.match(/<button\b[^>]*>([\s\S]*?)<\/button>/gi) || [];
  const linkButtonMatches = cleanMain.match(/<a\b[^>]*class="[^"]*(?:rounded-full|rounded-xl|rounded-2xl)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi) || [];
  
  const allButtons = [...buttonMatches, ...linkButtonMatches];
  const hindiButtons = [];

  allButtons.forEach((btn) => {
    const text = stripTags(btn);
    if (devanagariRegex.test(text)) {
      hindiButtons.push(text);
    }
  });

  // 3. Word Counts (English vs Hindi) in Page Content
  const visibleText = stripTags(cleanMain);
  const hindiWords = visibleText.match(devanagariWordRegex) || [];
  const englishWords = visibleText.match(englishWordRegex) || [];

  const totalWords = hindiWords.length + englishWords.length;
  const engPct = totalWords > 0 ? Math.round((englishWords.length / totalWords) * 100) : 0;
  const hindiPct = totalWords > 0 ? Math.round((hindiWords.length / totalWords) * 100) : 0;

  // Pass condition:
  // - Remaining Hindi buttons == 0
  // - Remaining Hindi headings == 0
  // - English % between 60% and 85% (targeting ~70:30)
  const pass = hindiButtons.length === 0 && hindiHeadings.length === 0 && engPct >= 60 && engPct <= 85;

  results.push({
    route: route.path,
    name: route.name,
    engWords: englishWords.length,
    hindiWords: hindiWords.length,
    totalWords,
    engPct,
    hindiPct,
    hindiHeadingsCount: hindiHeadings.length,
    hindiHeadings,
    hindiButtonsCount: hindiButtons.length,
    hindiButtons,
    pass,
  });
});

console.log(JSON.stringify(results, null, 2));

console.log('\n### 21-Route Language & Functional Verification Table\n');
console.log('| Route URL | Approx English % | Approx Hindi % | Remaining Hindi buttons (0) | Remaining Hindi headings (0) | Pass/Fail status |');
console.log('| :--- | :---: | :---: | :---: | :---: | :---: |');
results.forEach(r => {
  const status = r.pass ? '✅ PASS' : '❌ FAIL';
  console.log(`| \`${r.route}\` | ${r.engPct}% | ${r.hindiPct}% | ${r.hindiButtonsCount} | ${r.hindiHeadingsCount} | ${status} |`);
});
