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
  ['service-emergency.webp image', /service-emergency\.webp/],
  ['service-general-medicine.webp image', /service-general-medicine\.webp/],
  ['service-dressing-care.webp image', /service-dressing-care\.webp/]
]);

// 2. Doctors page checks
checkFile('doctors.html', [
  ['OPD 10:00 AM - 6:00 PM', /10:00 AM – 6:00 PM/],
  ['Sunday Closed', /Sunday: Closed/],
  ['Emergency link', /tel:\+919308348606/],
  ['Reception link', /tel:\+919341900715/]
]);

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
