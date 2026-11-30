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

  // 1 Leadership Profile Page
  { name: 'Jiyaul Ansari (Hospital Director)', path: '/leadership/jiyaul-ansari', file: 'leadership/jiyaul-ansari.html' },

  // 6 Service Detail Pages
  { name: 'General Medicine', path: '/services/general-medicine', file: 'services/general-medicine.html' },
  { name: 'General Surgery', path: '/services/general-surgery', file: 'services/general-surgery.html' },
  { name: 'Orthopaedic Surgery', path: '/services/orthopaedic-surgery', file: 'services/orthopaedic-surgery.html' },
  { name: 'Laparoscopic Surgery', path: '/services/laparoscopic-surgery', file: 'services/laparoscopic-surgery.html' },
  { name: 'Neurosurgery', path: '/services/neurosurgery', file: 'services/neurosurgery.html' },
  { name: 'Hospital Pharmacy', path: '/services/pharmacy', file: 'services/pharmacy.html' },

  // 10 Doctor Profile Pages
  { name: 'Dr. Parwej Alam', path: '/doctors/dr-parwej-alam', file: 'doctors/dr-parwej-alam.html' },
  { name: 'Dr. Rahbar Bharti', path: '/doctors/dr-rahbar-bharti', file: 'doctors/dr-rahbar-bharti.html' },
  { name: 'Dr. Sushil Singh', path: '/doctors/dr-sushil-singh', file: 'doctors/dr-sushil-singh.html' },
  { name: 'Dr. Chandan Kumar', path: '/doctors/dr-chandan-kumar', file: 'doctors/dr-chandan-kumar.html' },
  { name: 'Dr. Shalini Ekka', path: '/doctors/dr-shalini-ekka', file: 'doctors/dr-shalini-ekka.html' },
  { name: 'Dr. Deepak Kumar', path: '/doctors/dr-deepak-kumar', file: 'doctors/dr-deepak-kumar.html' },
  { name: 'Dr. Ravi Ranjan', path: '/doctors/dr-ravi-ranjan', file: 'doctors/dr-ravi-ranjan.html' },
  { name: 'Dr. Ashish Pal', path: '/doctors/dr-ashish-pal', file: 'doctors/dr-ashish-pal.html' },
  { name: 'Dr. Mujtaba Ahmad', path: '/doctors/dr-mujtaba-ahmad', file: 'doctors/dr-mujtaba-ahmad.html' },
  { name: 'Dr. Swati Lal', path: '/doctors/dr-swati-lal', file: 'doctors/dr-swati-lal.html' },

  // 1 Patient Reviews Page (Dedicated Route)
  { name: 'Patient Reviews', path: '/reviews', file: 'reviews.html' },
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
      pass: false,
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

  // 3. Language Ratio (English vs Hindi Words)
  const allText = stripTags(cleanMain);
  const hindiWords = (allText.match(devanagariWordRegex) || []).length;
  const englishWords = (allText.match(englishWordRegex) || []).length;
  const totalWords = hindiWords + englishWords;
  const englishRatio = totalWords > 0 ? ((englishWords / totalWords) * 100).toFixed(1) : '100.0';

  // 4. Check for Trailing Parentheses Translations
  const trailingParenthesesMatches = allText.match(/\([^\)]*[\u0900-\u097F]+[^\)]*\)/g) || [];

  // 5. Check for Incorrect Director Reference for Dr. Parwej Alam
  const hasParwejAsDirector = /(?:Dr\.?\s*)?Parwej(?:\s+Alam)?[^,.\n<]{0,25}\b(?:Hospital\s+)?Director\b/i.test(allText) ||
                              /\b(?:Hospital\s+)?Director\b[^,.\n<]{0,25}(?:Dr\.?\s*)?Parwej(?:\s+Alam)?/i.test(allText);

  // 6. Check that no synthetic data is leaked into production HTML
  const hasSyntheticLeak = allText.includes('syn-hi-') || allText.includes('syn-hing-') || allText.includes('syn-en-') || allText.includes('Development Testing Suite Active');

  results.push({
    name: route.name,
    path: route.path,
    file: route.file,
    hindiButtonsCount: hindiButtons.length,
    hindiButtons,
    hindiHeadingsCount: hindiHeadings.length,
    hindiHeadings,
    englishWords,
    hindiWords,
    englishRatio: `${englishRatio}%`,
    trailingParenthesesCount: trailingParenthesesMatches.length,
    hasParwejAsDirector,
    hasSyntheticLeak,
    pass: hindiButtons.length === 0 && hindiHeadings.length === 0 && !hasParwejAsDirector && !hasSyntheticLeak,
  });
});

const allPassed = results.every(r => r.pass);
console.log(`\nAudit summary: ${results.filter(r => r.pass).length}/${results.length} routes passed. Overall: ${allPassed ? 'ALL PASSED' : 'FAILURES DETECTED'}`);
if (!allPassed) {
  results.filter(r => !r.pass).forEach(r => console.error('FAILED ROUTE:', r));
  process.exit(1);
}
