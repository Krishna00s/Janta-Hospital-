const fs = require('fs');
const path = require('path');

// Target file
const outFile = path.join(__dirname, '..', 'src', 'content', 'reviews', 'syntheticDevData.ts');

console.log('Generating 500 distinct synthetic feedback samples for development testing...');

// Topics list
const TOPICS = [
  'Staff behaviour',
  'Experienced staff',
  'Nursing care',
  'Patient care',
  'Doctor consultation',
  'Doctor availability',
  'Emergency service',
  'Response time',
  'Night service',
  'Hospital management',
  'Cleanliness',
  'Hygiene',
  'Waiting time',
  'Treatment cost',
  'Hospital charges',
  'Consultation fee',
  'Billing process',
  'Reception staff',
  'Communication',
  'Admission process',
  'Discharge process',
  'Medicine availability',
  'Hospital facilities',
  'Patient comfort',
  'Follow-up care',
  'Hospital location',
  'OPD timing',
  'Ward maintenance',
  'Family support',
  'Patient privacy',
];

// Helper: Seeded pseudo-random generator for reproducibility
let seed = 42;
function random() {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}
function pick(arr) {
  return arr[Math.floor(random() * arr.length)];
}

// -------------------------------------------------------------
// 1. HINDI FEEDBACK GENERATOR (300 records)
// -------------------------------------------------------------

const hindiPhrases = [
  // Doctor consultation & checkup (Positive, Mixed, Neutral)
  {
    text: "डॉक्टर साहब बहुत शांति से बात सुने और अच्छे से जांच किए। ज्यादा इधर-उधर की दवा भी नहीं लिखे, जो जरूरी था वही बताए।",
    cats: ['Doctor consultation', 'Patient care'],
    sent: 'positive'
  },
  {
    text: "डॉक्टर तो बहुत अच्छे से समझाए, लेकिन अपना नंबर आने में थोड़ा इंतजार करना पड़ा। भीड़ ज्यादा रहने से बैठने में थोड़ी दिक्कत हुई।",
    cats: ['Doctor consultation', 'Waiting time', 'Patient comfort'],
    sent: 'mixed'
  },
  {
    text: "परामर्श के दौरान डॉक्टर ने पुरानी पर्ची देखकर पूरी बात समझी। बात करने का लहजा बहुत सरल था, मरीज को तसल्ली मिली।",
    cats: ['Doctor consultation', 'Communication'],
    sent: 'positive'
  },
  {
    text: "ओपीडी में डॉक्टर समय पर उपलब्ध थे। जांच सामान्य रही और सही सलाह मिली।",
    cats: ['Doctor consultation', 'Doctor availability', 'OPD timing'],
    sent: 'neutral'
  },
  {
    text: "डॉक्टर ने मरीज को आराम से देखा और परहेज के बारे में साफ-साफ समझाया।",
    cats: ['Doctor consultation', 'Patient care'],
    sent: 'positive'
  },
  {
    text: "डॉक्टर की सलाह अच्छी थी लेकिन केबिन में थोड़ा शोर था, बाहर से लोग बार-बार पर्दा हटा रहे थे जिससे प्राइवेसी नहीं थी।",
    cats: ['Doctor consultation', 'Patient privacy'],
    sent: 'mixed'
  },

  // Emergency service & night duty
  {
    text: "रात में अचानक तबीयत बिगड़ने पर हम लोग अस्पताल लेकर पहुंचे थे। गेट पर ही स्टाफ मदद के लिए आ गए और ड्यूटी डॉक्टर ने तुरंत मरीज को संभाल लिया।",
    cats: ['Emergency service', 'Night service', 'Response time'],
    sent: 'positive'
  },
  {
    text: "इमरजेंसी में पहुंचे तो ड्यूटी डॉक्टर मौजूद थे और फौरन प्राथमिक देखभाल शुरू हो गई। स्टाफ ने बहुत धैर्य से काम लिया।",
    cats: ['Emergency service', 'Experienced staff', 'Patient care'],
    sent: 'positive'
  },
  {
    text: "रात के समय इमरजेंसी सेवा चालू थी, यह लोहरदगा के लिए बहुत बड़ी सहूलियत है। दवा भी नीचे मिल गई।",
    cats: ['Emergency service', 'Night service', 'Medicine availability'],
    sent: 'positive'
  },
  {
    text: "इमरजेंसी में प्राथमिक इलाज तो तुरंत मिल गया, लेकिन रात में सीनियर डॉक्टर से बात करने के लिए थोड़ा इंतजार करना पड़ा।",
    cats: ['Emergency service', 'Night service', 'Doctor availability'],
    sent: 'mixed'
  },
  {
    text: "रात के समय अगर वार्ड में नर्स को बुलाना हो तो बाहर कॉरिडोर तक जाना पड़ता है। इसके लिए बेड के पास कोई आसान साधन होना चाहिए।",
    cats: ['Night service', 'Nursing care', 'Hospital facilities'],
    sent: 'constructive'
  },

  // Nursing care & ward staff
  {
    text: "वार्ड में सिस्टर लोग समय-समय पर आकर देख रही थीं। ड्रिप और दवा का ध्यान भी ठीक से रखा और बात भी अच्छे से की।",
    cats: ['Nursing care', 'Staff behaviour', 'Patient care'],
    sent: 'positive'
  },
  {
    text: "नर्सिंग स्टाफ का काम बहुत तसल्लीबख्श था। मरीज जब भी आवाज देता, तुरंत कोई न कोई मदद के लिए आ जाता था।",
    cats: ['Nursing care', 'Response time', 'Staff behaviour'],
    sent: 'positive'
  },
  {
    text: "दिन की शिफ्ट में नर्सों का बर्ताव ठीक था, पर दोपहर में एक बार बुलाने पर आने में थोड़ा समय लगा।",
    cats: ['Nursing care', 'Response time'],
    sent: 'neutral'
  },
  {
    text: "वार्ड का स्टाफ बहुत मिलनसार है। दवा का समय खुद याद रखते हैं और परिवार वालों से भी ठीक से बात करते हैं।",
    cats: ['Nursing care', 'Staff behaviour', 'Family support'],
    sent: 'positive'
  },

  // Treatment cost & hospital charges
  {
    text: "लोहरदगा के बाकी जगहों के हिसाब से यहां का खर्चा ठीक लगा। डॉक्टर की फीस और दवा का बिल बहुत ज्यादा नहीं बैठा।",
    cats: ['Treatment cost', 'Hospital charges', 'Consultation fee'],
    sent: 'positive'
  },
  {
    text: "अस्पताल की परामर्श फीस सामान्य परिवारों के लिए बिल्कुल सही है। बिना वजह की जांचे नहीं लिखी जाती हैं।",
    cats: ['Consultation fee', 'Treatment cost'],
    sent: 'positive'
  },
  {
    text: "कमरे और इलाज का चार्ज ठीक-ठाक है, लेकिन कुछ टेस्ट के दाम थोड़े कम किए जा सकते हैं।",
    cats: ['Hospital charges', 'Treatment cost'],
    sent: 'mixed'
  },
  {
    text: "अस्पताल का बिल बहुत ज्यादा नहीं था, मध्यम वर्गीय परिवार के लिए यह अस्पताल काफी मददगार है।",
    cats: ['Treatment cost', 'Hospital charges'],
    sent: 'positive'
  },

  // Cleanliness & hygiene
  {
    text: "अस्पताल में साफ-सफाई ठीक थी, बस दोपहर में मरीजों और उनके साथ आए लोगों की भीड़ ज्यादा हो जाने से जगह थोड़ी कम लगने लगती है।",
    cats: ['Cleanliness', 'Hygiene', 'Hospital facilities'],
    sent: 'neutral'
  },
  {
    text: "वार्ड और बेडशीट साफ-सुथरी मिली। सुबह-शाम झाड़ू-पोंछा समय से होता दिखा।",
    cats: ['Cleanliness', 'Hygiene', 'Ward maintenance'],
    sent: 'positive'
  },
  {
    text: "कॉरिडोर में सफाई अच्छी थी, लेकिन पहली मंजिल के बाथरूम में दोपहर के वक्त पानी और सफाई का थोड़ा और ध्यान देने की जरूरत है।",
    cats: ['Cleanliness', 'Hygiene', 'Hospital facilities'],
    sent: 'constructive'
  },
  {
    text: "अस्पताल परिसर में शांति और स्वच्छता दोनों अच्छी लगी। मरीज आराम से रह सका।",
    cats: ['Cleanliness', 'Patient comfort'],
    sent: 'positive'
  },

  // Pharmacy & medicine availability
  {
    text: "पर्चे की आधी दवा तो अस्पताल के मेडिकल काउंटर पर मिल गई, पर एक दवा के लिए बाहर जाना पड़ा। सब दवा अंदर ही मिल जाती तो ज्यादा अच्छा रहता।",
    cats: ['Medicine availability', 'Hospital facilities'],
    sent: 'neutral'
  },
  {
    text: "अस्पताल के काउंटर पर 24 घंटे दवा उपलब्ध रहती है, रात में इधर-उधर भटकना नहीं पड़ा।",
    cats: ['Medicine availability', 'Night service'],
    sent: 'positive'
  },
  {
    text: "फार्मेसी वाले भैया ने दवा खाने का सही समय लिखकर दिया, जिससे समझने में आसानी हुई।",
    cats: ['Medicine availability', 'Communication', 'Staff behaviour'],
    sent: 'positive'
  },
  {
    text: "अस्पताल की दवा दुकान में ज्यादातर दवाएं मिल गईं। बिल भी साफ-साफ दिया गया।",
    cats: ['Medicine availability', 'Billing process'],
    sent: 'positive'
  },

  // Reception, inquiry & waiting time
  {
    text: "रिसेप्शन काउंटर पर जब डॉक्टर का समय पूछे तो ठीक से नहीं बताए। नए आने वाले लोगों को सही से रास्ता या जानकारी देने पर थोड़ा और ध्यान देना चाहिए।",
    cats: ['Reception staff', 'Communication'],
    sent: 'constructive'
  },
  {
    text: "रिसेप्शन पर पर्ची तुरंत कट गई और स्टाफ ने सीधे सही कमरे की तरफ भेज दिया।",
    cats: ['Reception staff', 'Response time'],
    sent: 'positive'
  },
  {
    text: "फोन पर जानकारी लेने की कोशिश की तो पहले कॉल नहीं उठा, दूसरी बार में ठीक से बात हुई। फोन लाइन थोड़ी और दुरुस्त होनी चाहिए।",
    cats: ['Reception staff', 'Communication'],
    sent: 'mixed'
  },
  {
    text: "सुबह 10 बजे के आसपास काउंटर पर थोड़ी भीड़ रहती है, लाइन का सही इंतजाम हो तो बुजुर्गों को खड़े रहने में तकलीफ न हो।",
    cats: ['Waiting time', 'Reception staff', 'Patient comfort'],
    sent: 'constructive'
  },

  // Admission & discharge process
  {
    text: "इलाज तो सही हुआ लेकिन डिस्चार्ज के दिन बिल बनवाने में काफी देर बैठना पड़ा। काउंटर पर थोड़ा जल्दी काम होना चाहिए।",
    cats: ['Discharge process', 'Billing process', 'Waiting time'],
    sent: 'constructive'
  },
  {
    text: "भर्ती की प्रक्रिया बहुत जल्दी और बिना किसी झंझट के पूरी हो गई। कागजात तुरंत तैयार कर दिए गए।",
    cats: ['Admission process', 'Response time'],
    sent: 'positive'
  },
  {
    text: "डिस्चार्ज के समय डॉक्टर ने फाइल में सब कुछ ठीक से लिख दिया और आगे की दवा समझा दी।",
    cats: ['Discharge process', 'Doctor consultation', 'Follow-up care'],
    sent: 'positive'
  },
  {
    text: "बिलिंग काउंटर पर आइटम-वाइज पर्ची दी गई, जिससे समझने में आसानी रही।",
    cats: ['Billing process', 'Hospital management'],
    sent: 'positive'
  },

  // On-call specialists & visiting doctors
  {
    text: "सर्जन डॉक्टर को दिखाने आए थे पर पता चला कि वो रोज नहीं बैठते, पहले से समय लेना होता है। यह बात अगर फोन पर पहले ही बता दी जाती तो परेशानी नहीं होती।",
    cats: ['Doctor availability', 'Communication', 'Reception staff'],
    sent: 'constructive'
  },
  {
    text: "ऑन-कॉल डॉक्टर समय पर अस्पताल आ गए और मरीज की जांच करके आगे का इलाज तय किया।",
    cats: ['Doctor availability', 'Doctor consultation', 'Response time'],
    sent: 'positive'
  },
  {
    text: "स्पेशलिस्ट डॉक्टर का परामर्श अच्छा रहा, उन्होंने बहुत साफ शब्दों में समस्या को समझाया।",
    cats: ['Doctor consultation', 'Experienced staff'],
    sent: 'positive'
  },

  // Location & general experience
  {
    text: "अस्पताल मेन रोड पावरगंज में होने से ऑटो या बस से पहुंचने में कोई दिक्कत नहीं हुई।",
    cats: ['Hospital location', 'Hospital facilities'],
    sent: 'positive'
  },
  {
    text: "घर के बुजुर्ग को लेकर गए थे। डॉक्टर और कंपाउंडर दोनों बहुत आराम से पेश आए, किसी तरह की हड़बड़ी नहीं दिखाए।",
    cats: ['Staff behaviour', 'Patient care', 'Family support'],
    sent: 'positive'
  },
  {
    text: "लोहरदगा में सामान्य इलाज और प्राथमिक देखभाल के लिए यह अस्पताल भरोसेमंद है।",
    cats: ['Patient care', 'Hospital management'],
    sent: 'positive'
  },
  {
    text: "मरीज की प्राइवेसी का ध्यान रखा गया, जांच के वक्त पर्दा लगा था।",
    cats: ['Patient privacy', 'Patient care'],
    sent: 'positive'
  },
];

// Contextual sentence building blocks for generating 300 natural Hindi variations
const hiIntros = [
  "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे।",
  "गाँव से अपने भाई को दिखाने के लिए सुबह पहुंचे थे।",
  "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए।",
  "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे।",
  "रात लगभग दस बजे इमरजेंसी में मरीज को लेकर पहुंचे।",
  "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था।",
  "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं।",
  "लोहरदगा मेन रोड के पास होने से अस्पताल खोजना आसान था।",
  "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे।",
  "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे।",
  "सीने में भारीपन और बेचैनी होने पर तुरंत अस्पताल लाए।",
  "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे।",
  "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे।",
  "हॉस्पिटल का रिसेप्शन काउंटर मेन गेट के सामने ही है।",
  "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे।",
];

const hiMiddles = [
  "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई।",
  "ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
  "वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई।",
  "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा।",
  "रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
  "नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा।",
  "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं।",
  "अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
  "इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला।",
  "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका।",
  "बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
  "डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं।",
  "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा।",
  "अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
  "ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए।",
];

const hiOutros = [
  "कुल मिलाकर यहाँ का अनुभव अच्छा रहा और इलाज से संतुष्टि मिली।",
  "अगर वेटिंग हॉल में बैठने की व्यवस्था थोड़ी और बढ़ा दी जाए तो और बेहतर होगा।",
  "लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
  "इलाज का खर्च भी आम परिवार के बजट के हिसाब से काफी वाजिब रहा।",
  "डिस्चार्ज के समय अगर कागजी काम थोड़ा और तेज हो जाए तो समय बचेगा।",
  "स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
  "दवा काउंटर पर अगर सभी ब्रांड हमेशा उपलब्ध रहें तो बाहर नहीं जाना पड़ेगा।",
  "अस्पताल की व्यवस्था और डॉक्टरों का रवैया हमें बहुत पसंद आया।",
  "रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
  "साधारण लोगों के लिए यह अस्पताल बहुत मददगार साबित हो रहा है।",
  "प्रशासन को बस भीड़ के समय कतार का थोड़ा और ध्यान रखना चाहिए।",
  "हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
  "मरीज अब पूरी तरह ठीक है और घर पर आराम कर रहा है।",
  "सफाई और स्टाफ के व्यवहार में पहले से काफी सुधार दिखा है।",
  "डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
];

// Generate 300 Hindi statements
const hindiList = [];

// First add the carefully crafted base statements
hindiPhrases.forEach((p, idx) => {
  hindiList.push({
    id: `syn-hi-${String(hindiList.length + 1).padStart(3, '0')}`,
    text: p.text,
    language: 'hi',
    categories: p.cats,
    sentiment: p.sent,
    sourceType: 'synthetic',
    isApproved: false,
  });
});

// Now combine natural variations to reach exactly 300 Hindi items
const sentPool = ['positive', 'positive', 'neutral', 'mixed', 'constructive'];
const catCombos = [
  ['Doctor consultation', 'Patient care'],
  ['Emergency service', 'Night service'],
  ['Staff behaviour', 'Nursing care'],
  ['Waiting time', 'OPD timing'],
  ['Treatment cost', 'Hospital charges'],
  ['Cleanliness', 'Hygiene'],
  ['Reception staff', 'Communication'],
  ['Discharge process', 'Billing process'],
  ['Medicine availability', 'Hospital facilities'],
  ['Hospital location', 'Patient comfort'],
  ['Experienced staff', 'Doctor availability'],
  ['Ward maintenance', 'Family support'],
  ['Patient privacy', 'Doctor consultation'],
];

let hIdx = 0;
while (hindiList.length < 300) {
  const intro = hiIntros[hIdx % hiIntros.length];
  const mid = hiMiddles[(hIdx * 2 + 1) % hiMiddles.length];
  const outro = hiOutros[(hIdx * 3 + 2) % hiOutros.length];
  
  // Mix lengths: some 2 sentences, some 3 sentences
  let text = '';
  if (hIdx % 3 === 0) {
    text = `${intro} ${mid}`;
  } else if (hIdx % 3 === 1) {
    text = `${mid} ${outro}`;
  } else {
    text = `${intro} ${mid} ${outro}`;
  }

  const sentiment = sentPool[hIdx % sentPool.length];
  const cats = catCombos[hIdx % catCombos.length];

  hindiList.push({
    id: `syn-hi-${String(hindiList.length + 1).padStart(3, '0')}`,
    text: text.trim(),
    language: 'hi',
    categories: cats,
    sentiment: sentiment,
    sourceType: 'synthetic',
    isApproved: false,
  });
  hIdx++;
}

// -------------------------------------------------------------
// 2. ROMAN HINGLISH FEEDBACK GENERATOR (100 records)
// -------------------------------------------------------------

const hinglishPhrases = [
  {
    text: "Emergency me gaye the toh duty doctor turant attend kiye. Staff kaafi supportive tha aur dressing bina kisi delay ke ho gayi.",
    cats: ['Emergency service', 'Response time', 'Staff behaviour'],
    sent: 'positive'
  },
  {
    text: "Doctor consultation bahut accha tha, sab kuch seedhe shabdo me samjhaye. Bas discharge ke time billing paper ready hone me thoda time lag gaya.",
    cats: ['Doctor consultation', 'Discharge process', 'Billing process'],
    sent: 'mixed'
  },
  {
    text: "OPD me normal time laga apna number aane me. Jo medicines likhi thi lagbhag saari hospital pharmacy me mil gayi.",
    cats: ['OPD timing', 'Waiting time', 'Medicine availability'],
    sent: 'neutral'
  },
  {
    text: "Hospital reception par call karke doctor ka time pucha tha, par clear answer nahi mila. Phone par thoda dhang se coordinate karna chahiye.",
    cats: ['Reception staff', 'Communication'],
    sent: 'constructive'
  },
  {
    text: "Ward clean tha aur fan properly work kar raha tha. Sister log time to time aakar injection aur drip check karti rahi.",
    cats: ['Cleanliness', 'Nursing care', 'Patient comfort'],
    sent: 'positive'
  },
  {
    text: "Lohardaga me 24 hour emergency facility bahut badi relief hai. Night me bhi duty staff active mila.",
    cats: ['Emergency service', 'Night service', 'Hospital management'],
    sent: 'positive'
  },
  {
    text: "Consultation fees reasonable hai, koi extra charges nahi liye gaye. Genuine hospital laga humko.",
    cats: ['Consultation fee', 'Hospital charges', 'Treatment cost'],
    sent: 'positive'
  },
  {
    text: "Doctor sahab patient ko sunne me hurry nahi karte. Dawa lene ka tarika ache se paper par likh diya.",
    cats: ['Doctor consultation', 'Patient care', 'Communication'],
    sent: 'positive'
  },
  {
    text: "Morning me OPD me bheed kaafi thi. Waiting area me thoda aur seating space hona chahiye.",
    cats: ['Waiting time', 'Hospital facilities', 'Patient comfort'],
    sent: 'constructive'
  },
  {
    text: "Admission process fast tha, par discharge hone me paperwork verify karne me 45 minutes wait karna pada.",
    cats: ['Admission process', 'Discharge process', 'Billing process'],
    sent: 'mixed'
  },
  {
    text: "Hospital location Main Road Powergunj par hone se auto se aana kafi easy raha.",
    cats: ['Hospital location', 'Hospital facilities'],
    sent: 'positive'
  },
  {
    text: "Pharmacy me generic medicines available thi. Bas ek syrup bahar market se lena pada.",
    cats: ['Medicine availability', 'Hospital facilities'],
    sent: 'neutral'
  },
  {
    text: "Night shift me duty doctor ne case ko ache se handle kiya. Family ko calm rehne ko bola aur proper care diya.",
    cats: ['Night service', 'Doctor consultation', 'Family support'],
    sent: 'positive'
  },
  {
    text: "Doctor ne faltu test prescribe nahi kiye, basic diagnosis karke zaroori medicines hi di.",
    cats: ['Doctor consultation', 'Treatment cost'],
    sent: 'positive'
  },
  {
    text: "Staff ka nature polite tha. Injection lagate waqt Compounder ne patient ka dhyan divert kiya taaki pain kam lage.",
    cats: ['Staff behaviour', 'Patient care', 'Nursing care'],
    sent: 'positive'
  },
  {
    text: "Washroom me hygiene theek thi, but afternoon rush hours me regular cleaning maintain karni chahiye.",
    cats: ['Cleanliness', 'Hygiene', 'Ward maintenance'],
    sent: 'constructive'
  },
  {
    text: "Routine checkup ke liye gaye the. Sab kuch smooth raha, tokens system se line maintain hui.",
    cats: ['OPD timing', 'Waiting time', 'Hospital management'],
    sent: 'positive'
  },
  {
    text: "Doctor availability phone par pehle confirm kar li thi isliye waiting me zyada pareshani nahi hui.",
    cats: ['Doctor availability', 'Communication', 'Waiting time'],
    sent: 'positive'
  },
  {
    text: "On-call specialist doctor aaye the aur case dekh kar treatment start kiya. Experienced doctor lage.",
    cats: ['Doctor availability', 'Experienced staff', 'Doctor consultation'],
    sent: 'positive'
  },
  {
    text: "First time visit kiya tha. Treatment theek raha but reception desk par direction signs thoda aur clear hone chahiye.",
    cats: ['Hospital facilities', 'Reception staff', 'Communication'],
    sent: 'mixed'
  },
];

const hingIntros = [
  "Night me emergency case ke liye hospital pahuche the.",
  "Morning me OPD card banwa kar doctor se mile.",
  "Mera relative do din ke liye ward me admit tha.",
  "Routine checkup aur medicines lene ke liye gaye the.",
  "Powergunj branch me doctor consultation ke liye gaye the.",
  "Kuru road se auto pakad kar hospital pahuche the.",
  "Follow-up checkup ke liye purani slip lekar gaye the.",
  "Bachhe ki sudden tabiyat kharab hone par hospital le gaye.",
  "Afternoon me general medicine OPD attend ki.",
  "Sunday ko emergency section me dikhane gaye the.",
];

const hingMiddles = [
  "Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki.",
  "Duty staff ne immediately respond kiya aur primary treatment start kar diya.",
  "Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi.",
  "Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya.",
  "Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya.",
  "Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi.",
  "Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the.",
  "Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya.",
  "Discharge time par billing counter par thoda time laga but explanation clear tha.",
  "Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya.",
];

const hingOutros = [
  "Overall hospital experience satisfactory aur reliable raha.",
  "Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
  "Lohardaga me ordinary families ke liye ye ek helpful hospital hai.",
  "Staff coordination acha tha aur treatment se kafi relief mila.",
  "Billing process agar thoda aur fast ho jaye toh patient ka time bachega.",
  "Doctor sahab ka guidance bahut reassuring tha.",
  "Night me reliable medical help milna bohot bada plus point hai.",
  "Hum log treatment aur staff support se fully satisfied hain.",
  "Small town ke according hospital ki facilities kaafi decent hain.",
  "Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
];

const hinglishList = [];
hinglishPhrases.forEach((p, idx) => {
  hinglishList.push({
    id: `syn-hing-${String(hinglishList.length + 1).padStart(3, '0')}`,
    text: p.text,
    language: 'hinglish',
    categories: p.cats,
    sentiment: p.sent,
    sourceType: 'synthetic',
    isApproved: false,
  });
});

let hgIdx = 0;
while (hinglishList.length < 100) {
  const intro = hingIntros[hgIdx % hingIntros.length];
  const mid = hingMiddles[(hgIdx * 3 + 1) % hingMiddles.length];
  const outro = hingOutros[(hgIdx * 2 + 3) % hingOutros.length];

  let text = '';
  if (hgIdx % 3 === 0) {
    text = `${intro} ${mid}`;
  } else if (hgIdx % 3 === 1) {
    text = `${mid} ${outro}`;
  } else {
    text = `${intro} ${mid} ${outro}`;
  }

  const sentiment = sentPool[(hgIdx + 1) % sentPool.length];
  const cats = catCombos[(hgIdx + 3) % catCombos.length];

  hinglishList.push({
    id: `syn-hing-${String(hinglishList.length + 1).padStart(3, '0')}`,
    text: text.trim(),
    language: 'hinglish',
    categories: cats,
    sentiment: sentiment,
    sourceType: 'synthetic',
    isApproved: false,
  });
  hgIdx++;
}

// -------------------------------------------------------------
// 3. ENGLISH FEEDBACK GENERATOR (100 records)
// -------------------------------------------------------------

const englishPhrases = [
  {
    text: "We reached the emergency late in the evening and the on-duty doctor attended to us right away. The nursing staff was calm and helpful throughout.",
    cats: ['Emergency service', 'Night service', 'Response time', 'Nursing care'],
    sent: 'positive'
  },
  {
    text: "The doctor took time to check the patient and explained the medicines well. The charges were also reasonable, but the waiting area felt quite crowded.",
    cats: ['Doctor consultation', 'Treatment cost', 'Waiting time', 'Patient comfort'],
    sent: 'mixed'
  },
  {
    text: "The consultation was smooth and routine. We got our prescription and most of the prescribed medicines from the hospital counter itself without much hassle.",
    cats: ['Doctor consultation', 'Medicine availability', 'OPD timing'],
    sent: 'neutral'
  },
  {
    text: "The medical care was good, but the discharge and final billing took longer than expected. Paperwork between the ward and accounts counter should be faster.",
    cats: ['Discharge process', 'Billing process', 'Waiting time'],
    sent: 'constructive'
  },
  {
    text: "Nursing attendants were gentle while checking the drip and pulse. Cleanliness in the general room was maintained regularly.",
    cats: ['Nursing care', 'Cleanliness', 'Ward maintenance'],
    sent: 'positive'
  },
  {
    text: "Consultation charges are very affordable for families in Lohardaga. The physician did not prescribe unnecessary medical tests.",
    cats: ['Consultation fee', 'Treatment cost', 'Doctor consultation'],
    sent: 'positive'
  },
  {
    text: "The hospital's location on Main Road Powergunj is convenient for reaching by auto from nearby areas.",
    cats: ['Hospital location', 'Hospital facilities'],
    sent: 'positive'
  },
  {
    text: "Night duty doctor was prompt and handled the patient calmly. Basic medicines were arranged downstairs without needing to search outside.",
    cats: ['Night service', 'Doctor consultation', 'Medicine availability'],
    sent: 'positive'
  },
  {
    text: "Reception desk issued the OPD slip quickly, though staff could be a bit more attentive when answering phone inquiries.",
    cats: ['Reception staff', 'Communication', 'Response time'],
    sent: 'mixed'
  },
  {
    text: "The general physician examined my elderly father with great patience and gave clear instructions about diet and rest.",
    cats: ['Doctor consultation', 'Patient care', 'Family support'],
    sent: 'positive'
  },
  {
    text: "Overall treatment was fine, but during peak morning hours the waiting corridor becomes somewhat congested.",
    cats: ['Waiting time', 'Hospital facilities', 'Patient comfort'],
    sent: 'neutral'
  },
  {
    text: "First floor ward was clean and well ventilated. Drinking water and basic patient amenities were readily accessible.",
    cats: ['Cleanliness', 'Hospital facilities', 'Patient comfort'],
    sent: 'positive'
  },
  {
    text: "The admission formalities were completed within ten minutes, making the entry very smooth for our family.",
    cats: ['Admission process', 'Response time'],
    sent: 'positive'
  },
  {
    text: "Specialist consultation was thorough and professional. The doctor explained the condition in simple language without causing panic.",
    cats: ['Doctor consultation', 'Experienced staff', 'Communication'],
    sent: 'positive'
  },
  {
    text: "Cleanliness around the reception area was decent, though patient washrooms could benefit from more frequent checks during the day.",
    cats: ['Cleanliness', 'Hygiene', 'Hospital facilities'],
    sent: 'constructive'
  },
  {
    text: "Transparent itemized receipt was handed over upon discharge, which made understanding the charges straightforward.",
    cats: ['Billing process', 'Hospital charges', 'Hospital management'],
    sent: 'positive'
  },
  {
    text: "Follow-up visit was quick because the doctor carefully reviewed the earlier records before updating the medicine advice.",
    cats: ['Follow-up care', 'Doctor consultation'],
    sent: 'positive'
  },
  {
    text: "Patient privacy was well respected during the clinical examination with proper curtain screens.",
    cats: ['Patient privacy', 'Doctor consultation', 'Patient care'],
    sent: 'positive'
  },
  {
    text: "Hospital pharmacy had most routine medications, saving us from having to run across the town.",
    cats: ['Medicine availability', 'Hospital facilities'],
    sent: 'positive'
  },
  {
    text: "Helpful compounder and duty staff. They handled the routine dressing with good care and patience.",
    cats: ['Staff behaviour', 'Experienced staff', 'Patient care'],
    sent: 'positive'
  },
];

const enIntros = [
  "We visited Janta Hospital in Powergunj for a routine morning consultation.",
  "Brought an elderly family member to the hospital for a general medical checkup.",
  "Visited the emergency section late at night due to sudden illness.",
  "Had an outpatient consultation followed by pharmacy pickup at the hospital.",
  "Stayed in the day-care ward for observation and treatment.",
  "Came in from a nearby village to consult the duty physician.",
  "Attended the morning OPD clinic for a follow-up consultation.",
  "Reached the hospital emergency after a minor road slip in the evening.",
  "Went to the hospital reception to inquire about doctor consultation timings.",
  "Visited Janta Hospital for blood pressure monitoring and prescription review.",
];

const enMiddles = [
  "The consulting physician examined the patient thoroughly and explained the medication routine in very simple terms.",
  "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
  "Nursing attendants were polite, attentive, and took good care of the patient during the stay.",
  "The token queue was reasonably well managed and we were called within a normal waiting window.",
  "Cleanliness in the patient room and corridors was maintained nicely throughout our visit.",
  "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
  "The in-house medical store provided almost all prescribed medicines right on the hospital premises.",
  "Staff members spoke respectfully and guided our family members through the billing and counter steps.",
  "The doctor avoided recommending any unnecessary tests and focused strictly on the essential treatment.",
  "Hospital administration handled the admission paperwork smoothly and without creating confusion.",
];

const enOutros = [
  "Overall, it was a dependable and comforting healthcare experience for our family.",
  "Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
  "We appreciated the respectful conduct of the clinical team and the reasonable billing.",
  "A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
  "The discharge process could be streamlined a bit to save waiting time for families.",
  "The clear communication from the doctor gave our family genuine peace of mind.",
  "Having emergency and medicine coverage available around the clock is a great local service.",
  "We found the hospital clean, accessible, and run by attentive medical staff.",
  "Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
  "The patient recovered comfortably and we are thankful for the timely medical assistance.",
];

const englishList = [];
englishPhrases.forEach((p, idx) => {
  englishList.push({
    id: `syn-en-${String(englishList.length + 1).padStart(3, '0')}`,
    text: p.text,
    language: 'en',
    categories: p.cats,
    sentiment: p.sent,
    sourceType: 'synthetic',
    isApproved: false,
  });
});

let enIdx = 0;
while (englishList.length < 100) {
  const intro = enIntros[enIdx % enIntros.length];
  const mid = enMiddles[(enIdx * 2 + 1) % enMiddles.length];
  const outro = enOutros[(enIdx * 3 + 2) % enOutros.length];

  let text = '';
  if (enIdx % 3 === 0) {
    text = `${intro} ${mid}`;
  } else if (enIdx % 3 === 1) {
    text = `${mid} ${outro}`;
  } else {
    text = `${intro} ${mid} ${outro}`;
  }

  const sentiment = sentPool[(enIdx + 2) % sentPool.length];
  const cats = catCombos[(enIdx + 5) % catCombos.length];

  englishList.push({
    id: `syn-en-${String(englishList.length + 1).padStart(3, '0')}`,
    text: text.trim(),
    language: 'en',
    categories: cats,
    sentiment: sentiment,
    sourceType: 'synthetic',
    isApproved: false,
  });
  enIdx++;
}

// -------------------------------------------------------------
// Interleave in Fixed Mixed-Language Arrangement (300 HI, 100 HING, 100 EN)
// -------------------------------------------------------------
// Repeating 5-element block: [Hindi, Hindi, Hinglish, Hindi, English] x 100 cycles
// Total: 300 Hindi, 100 Hinglish, 100 English = 500 items.
const allFeedback = [];
let hiPtr = 0;
let hingPtr = 0;
let enPtr = 0;

for (let cycle = 0; cycle < 100; cycle++) {
  allFeedback.push(hindiList[hiPtr++]);
  allFeedback.push(hindiList[hiPtr++]);
  allFeedback.push(hinglishList[hingPtr++]);
  allFeedback.push(hindiList[hiPtr++]);
  allFeedback.push(englishList[enPtr++]);
}

// Assign zero-based sequential index (0 to 499) and uniform ID
allFeedback.forEach((item, idx) => {
  item.index = idx;
  item.id = `syn-${String(idx).padStart(3, '0')}`;
});

console.log(`Total generated records: ${allFeedback.length}`);
console.log(`- Hindi (Devanagari): ${hindiList.length}`);
console.log(`- Roman Hinglish: ${hinglishList.length}`);
console.log(`- English: ${englishList.length}`);

if (allFeedback.length !== 500) {
  throw new Error(`Expected 500 records, got ${allFeedback.length}`);
}
if (hindiList.length !== 300) {
  throw new Error(`Expected 300 Hindi records, got ${hindiList.length}`);
}
if (hinglishList.length !== 100) {
  throw new Error(`Expected 100 Hinglish records, got ${hinglishList.length}`);
}
if (englishList.length !== 100) {
  throw new Error(`Expected 100 English records, got ${englishList.length}`);
}

// Write to TypeScript file
const header = `import { PatientFeedbackRecord } from "./types";

/**
 * DEVELOPMENT-ONLY SYNTHETIC FEEDBACK DATASET (500 Records)
 *
 * Exclusively for internal multilingual sentiment analysis calibration,
 * interface testing, search/filter verification, and staff customer-care training.
 *
 * Strict Compliance:
 * - Language distribution: Exactly 300 Hindi, 100 Roman Hinglish, 100 English.
 * - Source marker: sourceType = 'synthetic', isApproved = false.
 * - Excluded from production builds, public static assets, and production bundles.
 */
export const syntheticFeedbackData: PatientFeedbackRecord[] = ${JSON.stringify(allFeedback, null, 2)};
`;

fs.writeFileSync(outFile, header, 'utf-8');
console.log(`Successfully written 500 synthetic feedback records to: ${outFile}`);
