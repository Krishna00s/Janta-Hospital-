const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '..', 'out');

// Files to check
const pagesToCheck = [
  { name: 'Homepage', file: 'index.html' },
  { name: 'Doctors Page', file: 'doctors.html' },
  { name: 'Director Page', file: 'leadership/jiyaul-ansari.html' },
  { name: 'Doctor Profile (Dr. Parwej)', file: 'doctors/dr-parwej-alam.html' },
  { name: 'Doctor Profile (Dr. Rahbar)', file: 'doctors/dr-rahbar-bharti.html' },
  { name: 'Service Detail (General Surgery)', file: 'services/general-surgery.html' },
];

console.log('=== Checking 4:5 Aspect Ratio In Rendered HTML ===');

pagesToCheck.forEach(page => {
  const filePath = path.join(outDir, page.file);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing file: ${filePath}`);
    return;
  }
  const content = fs.readFileSync(filePath, 'utf-8');

  // Check aspect-ratio: 4 / 5 or aspect-[4/5]
  const hasAspectRatioInline = content.includes('aspect-ratio:4 / 5') || content.includes('aspect-ratio: 4 / 5');
  const hasAspectClass = content.includes('aspect-[4/5]');
  
  // Count portrait slots (either DoctorPortrait or LeadershipPortrait)
  const portraitMatch = content.match(/aspect-ratio:\s*4\s*\/\s*5/g) || [];
  
  console.log(`\nPage: ${page.name}`);
  console.log(`- 4:5 inline aspect-ratio occurrences: ${portraitMatch.length}`);
  console.log(`- Has aspect-[4/5] class: ${hasAspectClass}`);
  console.log(`- Has inline aspect-ratio style: ${hasAspectRatioInline}`);
});
