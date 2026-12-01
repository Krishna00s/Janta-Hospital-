const fs = require('fs');
const path = require('path');

function checkFile(relPath, tests) {
  const filePath = path.join(process.cwd(), '.next/server/app', relPath);
  if (!fs.existsSync(filePath)) {
    console.error('File not found: ' + filePath);
    process.exit(1);
  }
  const content = fs.readFileSync(filePath, 'utf8');
  for (const [desc, regex] of tests) {
    if (!regex.test(content)) {
      console.error('FAIL in ' + relPath + ': ' + desc);
      process.exit(1);
    }
  }
  console.log('PASS: ' + relPath);
}

// 1. Homepage checks
checkFile('index.html', [
  ['Director name', /Jiyaul Ansari/],
  ['Executive Governance', /Executive Governance/],
  ['service-appointment-desk image', /service-appointment-desk\.webp/],
  ['OPD 10:00 AM - 6:00 PM', /10:00 AM – 6:00 PM/],
  ['Sunday Closed', /Sunday: Closed/],
  ['Emergency tel link', /tel:\+919308348606/],
  ['General tel link', /tel:\+919341900715/],
  ['gallery-entrance.webp authentic hospital image', /gallery-entrance\.webp/],
  ['service-dressing-care.webp image', /service-dressing-care\.webp/]
]);

// Ensure deprecated misleading service images are absent from homepage
const homeHtml = fs.readFileSync(path.join(process.cwd(), '.next/server/app/index.html'), 'utf8');
for (const deprecatedImg of ['service-emergency.webp', 'service-general-medicine.webp']) {
  if (homeHtml.includes(deprecatedImg)) {
    console.error('FAIL in index.html: deprecated image still present -> ' + deprecatedImg);
    process.exit(1);
  }
}

// 2. Doctors page checks
checkFile('doctors.html', [
  ['OPD 10:00 AM - 6:00 PM', /10:00 AM – 6:00 PM/],
  ['Sunday General OPD Closed', /Sunday: General OPD Closed/],
  ['Emergency care 24/7', /Emergency Care: Available 24\/7/i],
  ['Emergency link', /tel:\+919308348606/],
  ['Reception link', /tel:\+919341900715/]
]);

// Verify imagery audit & clinical hierarchy inside <main> on doctors.html
const doctorsHtml = fs.readFileSync(path.join(process.cwd(), '.next/server/app/doctors.html'), 'utf8');
const doctorsMainMatch = doctorsHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
const doctorsMain = doctorsMainMatch ? doctorsMainMatch[1] : doctorsHtml;
const bannedDoctorsImages = [
  'gallery-signboard.webp',
  'service-general-surgery.webp',
  'service-orthopaedic.webp',
  'service-neurosurgery.webp',
  'service-anaesthesia.webp',
];
for (const img of bannedDoctorsImages) {
  if (doctorsMain.includes(img)) {
    console.error('FAIL in doctors.html <main>: banned decorative image still present -> ' + img);
    process.exit(1);
  }
}

const hierarchyMarkers = [
  'Executive &amp; Administrative Direction',
  'General Physicians &amp; Primary Care',
  'General Surgery',
  'Orthopaedics &amp; Bone Care',
  'Obstetrics &amp; Gynaecology',
  'Neurosurgery &amp; Spine Care',
  'Anaesthesia',
  'OPD Consultation Schedule',
];
let lastIdx = -1;
for (const marker of hierarchyMarkers) {
  const idx = doctorsHtml.indexOf(marker, Math.max(0, lastIdx));
  if (idx === -1 || idx < lastIdx) {
    console.error('FAIL in doctors.html: hierarchy marker out of order or missing -> ' + marker);
    process.exit(1);
  }
  lastIdx = idx;
}
console.log('PASS: doctors.html imagery audit & hierarchy verified');

// 3. Contact page checks
checkFile('contact.html', [
  ['OPD 10:00 AM - 6:00 PM', /10:00 AM – 6:00 PM/],
  ['Sunday Closed', /Sunday: Closed/],
  ['Maps embed URL', /google\.com\/maps\/embed/],
  ['Emergency tel link', /tel:\+919308348606/]
]);

// 4. About page checks
checkFile('about.html', [
  ['OPD 10:00 AM - 6:00 PM', /10:00 AM – 6:00 PM/],
  ['Sunday Closed', /Sunday Closed/]
]);

console.log('All targeted verification tests passed!');
