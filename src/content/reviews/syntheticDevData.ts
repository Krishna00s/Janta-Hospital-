import { PatientFeedbackRecord } from "./types";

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
export const syntheticFeedbackData: PatientFeedbackRecord[] = [
  {
    "id": "syn-000",
    "text": "डॉक्टर साहब बहुत शांति से बात सुने और अच्छे से जांच किए। ज्यादा इधर-उधर की दवा भी नहीं लिखे, जो जरूरी था वही बताए।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 0
  },
  {
    "id": "syn-001",
    "text": "डॉक्टर तो बहुत अच्छे से समझाए, लेकिन अपना नंबर आने में थोड़ा इंतजार करना पड़ा। भीड़ ज्यादा रहने से बैठने में थोड़ी दिक्कत हुई।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Waiting time",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 1
  },
  {
    "id": "syn-002",
    "text": "Emergency me gaye the toh duty doctor turant attend kiye. Staff kaafi supportive tha aur dressing bina kisi delay ke ho gayi.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Response time",
      "Staff behaviour"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 2
  },
  {
    "id": "syn-003",
    "text": "परामर्श के दौरान डॉक्टर ने पुरानी पर्ची देखकर पूरी बात समझी। बात करने का लहजा बहुत सरल था, मरीज को तसल्ली मिली।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 3
  },
  {
    "id": "syn-004",
    "text": "We reached the emergency late in the evening and the on-duty doctor attended to us right away. The nursing staff was calm and helpful throughout.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service",
      "Response time",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 4
  },
  {
    "id": "syn-005",
    "text": "ओपीडी में डॉक्टर समय पर उपलब्ध थे। जांच सामान्य रही और सही सलाह मिली।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Doctor availability",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 5
  },
  {
    "id": "syn-006",
    "text": "डॉक्टर ने मरीज को आराम से देखा और परहेज के बारे में साफ-साफ समझाया।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 6
  },
  {
    "id": "syn-007",
    "text": "Doctor consultation bahut accha tha, sab kuch seedhe shabdo me samjhaye. Bas discharge ke time billing paper ready hone me thoda time lag gaya.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 7
  },
  {
    "id": "syn-008",
    "text": "डॉक्टर की सलाह अच्छी थी लेकिन केबिन में थोड़ा शोर था, बाहर से लोग बार-बार पर्दा हटा रहे थे जिससे प्राइवेसी नहीं थी।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient privacy"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 8
  },
  {
    "id": "syn-009",
    "text": "The doctor took time to check the patient and explained the medicines well. The charges were also reasonable, but the waiting area felt quite crowded.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Treatment cost",
      "Waiting time",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 9
  },
  {
    "id": "syn-010",
    "text": "रात में अचानक तबीयत बिगड़ने पर हम लोग अस्पताल लेकर पहुंचे थे। गेट पर ही स्टाफ मदद के लिए आ गए और ड्यूटी डॉक्टर ने तुरंत मरीज को संभाल लिया।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service",
      "Response time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 10
  },
  {
    "id": "syn-011",
    "text": "इमरजेंसी में पहुंचे तो ड्यूटी डॉक्टर मौजूद थे और फौरन प्राथमिक देखभाल शुरू हो गई। स्टाफ ने बहुत धैर्य से काम लिया।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Experienced staff",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 11
  },
  {
    "id": "syn-012",
    "text": "OPD me normal time laga apna number aane me. Jo medicines likhi thi lagbhag saari hospital pharmacy me mil gayi.",
    "language": "hinglish",
    "categories": [
      "OPD timing",
      "Waiting time",
      "Medicine availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 12
  },
  {
    "id": "syn-013",
    "text": "रात के समय इमरजेंसी सेवा चालू थी, यह लोहरदगा के लिए बहुत बड़ी सहूलियत है। दवा भी नीचे मिल गई।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service",
      "Medicine availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 13
  },
  {
    "id": "syn-014",
    "text": "The consultation was smooth and routine. We got our prescription and most of the prescribed medicines from the hospital counter itself without much hassle.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Medicine availability",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 14
  },
  {
    "id": "syn-015",
    "text": "इमरजेंसी में प्राथमिक इलाज तो तुरंत मिल गया, लेकिन रात में सीनियर डॉक्टर से बात करने के लिए थोड़ा इंतजार करना पड़ा।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 15
  },
  {
    "id": "syn-016",
    "text": "रात के समय अगर वार्ड में नर्स को बुलाना हो तो बाहर कॉरिडोर तक जाना पड़ता है। इसके लिए बेड के पास कोई आसान साधन होना चाहिए।",
    "language": "hi",
    "categories": [
      "Night service",
      "Nursing care",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 16
  },
  {
    "id": "syn-017",
    "text": "Hospital reception par call karke doctor ka time pucha tha, par clear answer nahi mila. Phone par thoda dhang se coordinate karna chahiye.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 17
  },
  {
    "id": "syn-018",
    "text": "वार्ड में सिस्टर लोग समय-समय पर आकर देख रही थीं। ड्रिप और दवा का ध्यान भी ठीक से रखा और बात भी अच्छे से की।",
    "language": "hi",
    "categories": [
      "Nursing care",
      "Staff behaviour",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 18
  },
  {
    "id": "syn-019",
    "text": "The medical care was good, but the discharge and final billing took longer than expected. Paperwork between the ward and accounts counter should be faster.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process",
      "Waiting time"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 19
  },
  {
    "id": "syn-020",
    "text": "नर्सिंग स्टाफ का काम बहुत तसल्लीबख्श था। मरीज जब भी आवाज देता, तुरंत कोई न कोई मदद के लिए आ जाता था।",
    "language": "hi",
    "categories": [
      "Nursing care",
      "Response time",
      "Staff behaviour"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 20
  },
  {
    "id": "syn-021",
    "text": "दिन की शिफ्ट में नर्सों का बर्ताव ठीक था, पर दोपहर में एक बार बुलाने पर आने में थोड़ा समय लगा।",
    "language": "hi",
    "categories": [
      "Nursing care",
      "Response time"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 21
  },
  {
    "id": "syn-022",
    "text": "Ward clean tha aur fan properly work kar raha tha. Sister log time to time aakar injection aur drip check karti rahi.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Nursing care",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 22
  },
  {
    "id": "syn-023",
    "text": "वार्ड का स्टाफ बहुत मिलनसार है। दवा का समय खुद याद रखते हैं और परिवार वालों से भी ठीक से बात करते हैं।",
    "language": "hi",
    "categories": [
      "Nursing care",
      "Staff behaviour",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 23
  },
  {
    "id": "syn-024",
    "text": "Nursing attendants were gentle while checking the drip and pulse. Cleanliness in the general room was maintained regularly.",
    "language": "en",
    "categories": [
      "Nursing care",
      "Cleanliness",
      "Ward maintenance"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 24
  },
  {
    "id": "syn-025",
    "text": "लोहरदगा के बाकी जगहों के हिसाब से यहां का खर्चा ठीक लगा। डॉक्टर की फीस और दवा का बिल बहुत ज्यादा नहीं बैठा।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges",
      "Consultation fee"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 25
  },
  {
    "id": "syn-026",
    "text": "अस्पताल की परामर्श फीस सामान्य परिवारों के लिए बिल्कुल सही है। बिना वजह की जांचे नहीं लिखी जाती हैं।",
    "language": "hi",
    "categories": [
      "Consultation fee",
      "Treatment cost"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 26
  },
  {
    "id": "syn-027",
    "text": "Lohardaga me 24 hour emergency facility bahut badi relief hai. Night me bhi duty staff active mila.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service",
      "Hospital management"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 27
  },
  {
    "id": "syn-028",
    "text": "कमरे और इलाज का चार्ज ठीक-ठाक है, लेकिन कुछ टेस्ट के दाम थोड़े कम किए जा सकते हैं।",
    "language": "hi",
    "categories": [
      "Hospital charges",
      "Treatment cost"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 28
  },
  {
    "id": "syn-029",
    "text": "Consultation charges are very affordable for families in Lohardaga. The physician did not prescribe unnecessary medical tests.",
    "language": "en",
    "categories": [
      "Consultation fee",
      "Treatment cost",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 29
  },
  {
    "id": "syn-030",
    "text": "अस्पताल का बिल बहुत ज्यादा नहीं था, मध्यम वर्गीय परिवार के लिए यह अस्पताल काफी मददगार है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 30
  },
  {
    "id": "syn-031",
    "text": "अस्पताल में साफ-सफाई ठीक थी, बस दोपहर में मरीजों और उनके साथ आए लोगों की भीड़ ज्यादा हो जाने से जगह थोड़ी कम लगने लगती है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 31
  },
  {
    "id": "syn-032",
    "text": "Consultation fees reasonable hai, koi extra charges nahi liye gaye. Genuine hospital laga humko.",
    "language": "hinglish",
    "categories": [
      "Consultation fee",
      "Hospital charges",
      "Treatment cost"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 32
  },
  {
    "id": "syn-033",
    "text": "वार्ड और बेडशीट साफ-सुथरी मिली। सुबह-शाम झाड़ू-पोंछा समय से होता दिखा।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene",
      "Ward maintenance"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 33
  },
  {
    "id": "syn-034",
    "text": "The hospital's location on Main Road Powergunj is convenient for reaching by auto from nearby areas.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 34
  },
  {
    "id": "syn-035",
    "text": "कॉरिडोर में सफाई अच्छी थी, लेकिन पहली मंजिल के बाथरूम में दोपहर के वक्त पानी और सफाई का थोड़ा और ध्यान देने की जरूरत है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 35
  },
  {
    "id": "syn-036",
    "text": "अस्पताल परिसर में शांति और स्वच्छता दोनों अच्छी लगी। मरीज आराम से रह सका।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 36
  },
  {
    "id": "syn-037",
    "text": "Doctor sahab patient ko sunne me hurry nahi karte. Dawa lene ka tarika ache se paper par likh diya.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 37
  },
  {
    "id": "syn-038",
    "text": "पर्चे की आधी दवा तो अस्पताल के मेडिकल काउंटर पर मिल गई, पर एक दवा के लिए बाहर जाना पड़ा। सब दवा अंदर ही मिल जाती तो ज्यादा अच्छा रहता।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 38
  },
  {
    "id": "syn-039",
    "text": "Night duty doctor was prompt and handled the patient calmly. Basic medicines were arranged downstairs without needing to search outside.",
    "language": "en",
    "categories": [
      "Night service",
      "Doctor consultation",
      "Medicine availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 39
  },
  {
    "id": "syn-040",
    "text": "अस्पताल के काउंटर पर 24 घंटे दवा उपलब्ध रहती है, रात में इधर-उधर भटकना नहीं पड़ा।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 40
  },
  {
    "id": "syn-041",
    "text": "फार्मेसी वाले भैया ने दवा खाने का सही समय लिखकर दिया, जिससे समझने में आसानी हुई।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Communication",
      "Staff behaviour"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 41
  },
  {
    "id": "syn-042",
    "text": "Morning me OPD me bheed kaafi thi. Waiting area me thoda aur seating space hona chahiye.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "Hospital facilities",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 42
  },
  {
    "id": "syn-043",
    "text": "अस्पताल की दवा दुकान में ज्यादातर दवाएं मिल गईं। बिल भी साफ-साफ दिया गया।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 43
  },
  {
    "id": "syn-044",
    "text": "Reception desk issued the OPD slip quickly, though staff could be a bit more attentive when answering phone inquiries.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication",
      "Response time"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 44
  },
  {
    "id": "syn-045",
    "text": "रिसेप्शन काउंटर पर जब डॉक्टर का समय पूछे तो ठीक से नहीं बताए। नए आने वाले लोगों को सही से रास्ता या जानकारी देने पर थोड़ा और ध्यान देना चाहिए।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 45
  },
  {
    "id": "syn-046",
    "text": "रिसेप्शन पर पर्ची तुरंत कट गई और स्टाफ ने सीधे सही कमरे की तरफ भेज दिया।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Response time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 46
  },
  {
    "id": "syn-047",
    "text": "Admission process fast tha, par discharge hone me paperwork verify karne me 45 minutes wait karna pada.",
    "language": "hinglish",
    "categories": [
      "Admission process",
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 47
  },
  {
    "id": "syn-048",
    "text": "फोन पर जानकारी लेने की कोशिश की तो पहले कॉल नहीं उठा, दूसरी बार में ठीक से बात हुई। फोन लाइन थोड़ी और दुरुस्त होनी चाहिए।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 48
  },
  {
    "id": "syn-049",
    "text": "The general physician examined my elderly father with great patience and gave clear instructions about diet and rest.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 49
  },
  {
    "id": "syn-050",
    "text": "सुबह 10 बजे के आसपास काउंटर पर थोड़ी भीड़ रहती है, लाइन का सही इंतजाम हो तो बुजुर्गों को खड़े रहने में तकलीफ न हो।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "Reception staff",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 50
  },
  {
    "id": "syn-051",
    "text": "इलाज तो सही हुआ लेकिन डिस्चार्ज के दिन बिल बनवाने में काफी देर बैठना पड़ा। काउंटर पर थोड़ा जल्दी काम होना चाहिए।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process",
      "Waiting time"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 51
  },
  {
    "id": "syn-052",
    "text": "Hospital location Main Road Powergunj par hone se auto se aana kafi easy raha.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 52
  },
  {
    "id": "syn-053",
    "text": "भर्ती की प्रक्रिया बहुत जल्दी और बिना किसी झंझट के पूरी हो गई। कागजात तुरंत तैयार कर दिए गए।",
    "language": "hi",
    "categories": [
      "Admission process",
      "Response time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 53
  },
  {
    "id": "syn-054",
    "text": "Overall treatment was fine, but during peak morning hours the waiting corridor becomes somewhat congested.",
    "language": "en",
    "categories": [
      "Waiting time",
      "Hospital facilities",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 54
  },
  {
    "id": "syn-055",
    "text": "डिस्चार्ज के समय डॉक्टर ने फाइल में सब कुछ ठीक से लिख दिया और आगे की दवा समझा दी।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Doctor consultation",
      "Follow-up care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 55
  },
  {
    "id": "syn-056",
    "text": "बिलिंग काउंटर पर आइटम-वाइज पर्ची दी गई, जिससे समझने में आसानी रही।",
    "language": "hi",
    "categories": [
      "Billing process",
      "Hospital management"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 56
  },
  {
    "id": "syn-057",
    "text": "Pharmacy me generic medicines available thi. Bas ek syrup bahar market se lena pada.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 57
  },
  {
    "id": "syn-058",
    "text": "सर्जन डॉक्टर को दिखाने आए थे पर पता चला कि वो रोज नहीं बैठते, पहले से समय लेना होता है। यह बात अगर फोन पर पहले ही बता दी जाती तो परेशानी नहीं होती।",
    "language": "hi",
    "categories": [
      "Doctor availability",
      "Communication",
      "Reception staff"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 58
  },
  {
    "id": "syn-059",
    "text": "First floor ward was clean and well ventilated. Drinking water and basic patient amenities were readily accessible.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hospital facilities",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 59
  },
  {
    "id": "syn-060",
    "text": "ऑन-कॉल डॉक्टर समय पर अस्पताल आ गए और मरीज की जांच करके आगे का इलाज तय किया।",
    "language": "hi",
    "categories": [
      "Doctor availability",
      "Doctor consultation",
      "Response time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 60
  },
  {
    "id": "syn-061",
    "text": "स्पेशलिस्ट डॉक्टर का परामर्श अच्छा रहा, उन्होंने बहुत साफ शब्दों में समस्या को समझाया।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Experienced staff"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 61
  },
  {
    "id": "syn-062",
    "text": "Night shift me duty doctor ne case ko ache se handle kiya. Family ko calm rehne ko bola aur proper care diya.",
    "language": "hinglish",
    "categories": [
      "Night service",
      "Doctor consultation",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 62
  },
  {
    "id": "syn-063",
    "text": "अस्पताल मेन रोड पावरगंज में होने से ऑटो या बस से पहुंचने में कोई दिक्कत नहीं हुई।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 63
  },
  {
    "id": "syn-064",
    "text": "The admission formalities were completed within ten minutes, making the entry very smooth for our family.",
    "language": "en",
    "categories": [
      "Admission process",
      "Response time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 64
  },
  {
    "id": "syn-065",
    "text": "घर के बुजुर्ग को लेकर गए थे। डॉक्टर और कंपाउंडर दोनों बहुत आराम से पेश आए, किसी तरह की हड़बड़ी नहीं दिखाए।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Patient care",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 65
  },
  {
    "id": "syn-066",
    "text": "लोहरदगा में सामान्य इलाज और प्राथमिक देखभाल के लिए यह अस्पताल भरोसेमंद है।",
    "language": "hi",
    "categories": [
      "Patient care",
      "Hospital management"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 66
  },
  {
    "id": "syn-067",
    "text": "Doctor ne faltu test prescribe nahi kiye, basic diagnosis karke zaroori medicines hi di.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Treatment cost"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 67
  },
  {
    "id": "syn-068",
    "text": "मरीज की प्राइवेसी का ध्यान रखा गया, जांच के वक्त पर्दा लगा था।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 68
  },
  {
    "id": "syn-069",
    "text": "Specialist consultation was thorough and professional. The doctor explained the condition in simple language without causing panic.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Experienced staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 69
  },
  {
    "id": "syn-070",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 70
  },
  {
    "id": "syn-071",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 71
  },
  {
    "id": "syn-072",
    "text": "Staff ka nature polite tha. Injection lagate waqt Compounder ne patient ka dhyan divert kiya taaki pain kam lage.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Patient care",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 72
  },
  {
    "id": "syn-073",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 73
  },
  {
    "id": "syn-074",
    "text": "Cleanliness around the reception area was decent, though patient washrooms could benefit from more frequent checks during the day.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 74
  },
  {
    "id": "syn-075",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 75
  },
  {
    "id": "syn-076",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 76
  },
  {
    "id": "syn-077",
    "text": "Washroom me hygiene theek thi, but afternoon rush hours me regular cleaning maintain karni chahiye.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene",
      "Ward maintenance"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 77
  },
  {
    "id": "syn-078",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 78
  },
  {
    "id": "syn-079",
    "text": "Transparent itemized receipt was handed over upon discharge, which made understanding the charges straightforward.",
    "language": "en",
    "categories": [
      "Billing process",
      "Hospital charges",
      "Hospital management"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 79
  },
  {
    "id": "syn-080",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 80
  },
  {
    "id": "syn-081",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 81
  },
  {
    "id": "syn-082",
    "text": "Routine checkup ke liye gaye the. Sab kuch smooth raha, tokens system se line maintain hui.",
    "language": "hinglish",
    "categories": [
      "OPD timing",
      "Waiting time",
      "Hospital management"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 82
  },
  {
    "id": "syn-083",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 83
  },
  {
    "id": "syn-084",
    "text": "Follow-up visit was quick because the doctor carefully reviewed the earlier records before updating the medicine advice.",
    "language": "en",
    "categories": [
      "Follow-up care",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 84
  },
  {
    "id": "syn-085",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 85
  },
  {
    "id": "syn-086",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 86
  },
  {
    "id": "syn-087",
    "text": "Doctor availability phone par pehle confirm kar li thi isliye waiting me zyada pareshani nahi hui.",
    "language": "hinglish",
    "categories": [
      "Doctor availability",
      "Communication",
      "Waiting time"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 87
  },
  {
    "id": "syn-088",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 88
  },
  {
    "id": "syn-089",
    "text": "Patient privacy was well respected during the clinical examination with proper curtain screens.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 89
  },
  {
    "id": "syn-090",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 90
  },
  {
    "id": "syn-091",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 91
  },
  {
    "id": "syn-092",
    "text": "On-call specialist doctor aaye the aur case dekh kar treatment start kiya. Experienced doctor lage.",
    "language": "hinglish",
    "categories": [
      "Doctor availability",
      "Experienced staff",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 92
  },
  {
    "id": "syn-093",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 93
  },
  {
    "id": "syn-094",
    "text": "Hospital pharmacy had most routine medications, saving us from having to run across the town.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 94
  },
  {
    "id": "syn-095",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 95
  },
  {
    "id": "syn-096",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 96
  },
  {
    "id": "syn-097",
    "text": "First time visit kiya tha. Treatment theek raha but reception desk par direction signs thoda aur clear hone chahiye.",
    "language": "hinglish",
    "categories": [
      "Hospital facilities",
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 97
  },
  {
    "id": "syn-098",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 98
  },
  {
    "id": "syn-099",
    "text": "Helpful compounder and duty staff. They handled the routine dressing with good care and patience.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Experienced staff",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 99
  },
  {
    "id": "syn-100",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 100
  },
  {
    "id": "syn-101",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 101
  },
  {
    "id": "syn-102",
    "text": "Night me emergency case ke liye hospital pahuche the. Duty staff ne immediately respond kiya aur primary treatment start kar diya.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 102
  },
  {
    "id": "syn-103",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 103
  },
  {
    "id": "syn-104",
    "text": "We visited Janta Hospital in Powergunj for a routine morning consultation. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 104
  },
  {
    "id": "syn-105",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 105
  },
  {
    "id": "syn-106",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 106
  },
  {
    "id": "syn-107",
    "text": "Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 107
  },
  {
    "id": "syn-108",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 108
  },
  {
    "id": "syn-109",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 109
  },
  {
    "id": "syn-110",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 110
  },
  {
    "id": "syn-111",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 111
  },
  {
    "id": "syn-112",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 112
  },
  {
    "id": "syn-113",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 113
  },
  {
    "id": "syn-114",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 114
  },
  {
    "id": "syn-115",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 115
  },
  {
    "id": "syn-116",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 116
  },
  {
    "id": "syn-117",
    "text": "Routine checkup aur medicines lene ke liye gaye the. Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 117
  },
  {
    "id": "syn-118",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 118
  },
  {
    "id": "syn-119",
    "text": "Had an outpatient consultation followed by pharmacy pickup at the hospital. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 119
  },
  {
    "id": "syn-120",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 120
  },
  {
    "id": "syn-121",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 121
  },
  {
    "id": "syn-122",
    "text": "Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 122
  },
  {
    "id": "syn-123",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 123
  },
  {
    "id": "syn-124",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 124
  },
  {
    "id": "syn-125",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 125
  },
  {
    "id": "syn-126",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 126
  },
  {
    "id": "syn-127",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 127
  },
  {
    "id": "syn-128",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 128
  },
  {
    "id": "syn-129",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We found the hospital clean, accessible, and run by attentive medical staff.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 129
  },
  {
    "id": "syn-130",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 130
  },
  {
    "id": "syn-131",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 131
  },
  {
    "id": "syn-132",
    "text": "Follow-up checkup ke liye purani slip lekar gaye the. Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 132
  },
  {
    "id": "syn-133",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 133
  },
  {
    "id": "syn-134",
    "text": "Attended the morning OPD clinic for a follow-up consultation. The token queue was reasonably well managed and we were called within a normal waiting window.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 134
  },
  {
    "id": "syn-135",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 135
  },
  {
    "id": "syn-136",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 136
  },
  {
    "id": "syn-137",
    "text": "Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 137
  },
  {
    "id": "syn-138",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 138
  },
  {
    "id": "syn-139",
    "text": "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 139
  },
  {
    "id": "syn-140",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 140
  },
  {
    "id": "syn-141",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 141
  },
  {
    "id": "syn-142",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 142
  },
  {
    "id": "syn-143",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 143
  },
  {
    "id": "syn-144",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps. Having emergency and medicine coverage available around the clock is a great local service.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 144
  },
  {
    "id": "syn-145",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 145
  },
  {
    "id": "syn-146",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 146
  },
  {
    "id": "syn-147",
    "text": "Sunday ko emergency section me dikhane gaye the. Discharge time par billing counter par thoda time laga but explanation clear tha.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 147
  },
  {
    "id": "syn-148",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 148
  },
  {
    "id": "syn-149",
    "text": "Visited Janta Hospital for blood pressure monitoring and prescription review. Hospital administration handled the admission paperwork smoothly and without creating confusion.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 149
  },
  {
    "id": "syn-150",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 150
  },
  {
    "id": "syn-151",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 151
  },
  {
    "id": "syn-152",
    "text": "Duty staff ne immediately respond kiya aur primary treatment start kar diya. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 152
  },
  {
    "id": "syn-153",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 153
  },
  {
    "id": "syn-154",
    "text": "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We appreciated the respectful conduct of the clinical team and the reasonable billing.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 154
  },
  {
    "id": "syn-155",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 155
  },
  {
    "id": "syn-156",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 156
  },
  {
    "id": "syn-157",
    "text": "Morning me OPD card banwa kar doctor se mile. Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 157
  },
  {
    "id": "syn-158",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 158
  },
  {
    "id": "syn-159",
    "text": "Brought an elderly family member to the hospital for a general medical checkup. The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 159
  },
  {
    "id": "syn-160",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 160
  },
  {
    "id": "syn-161",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 161
  },
  {
    "id": "syn-162",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 162
  },
  {
    "id": "syn-163",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 163
  },
  {
    "id": "syn-164",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 164
  },
  {
    "id": "syn-165",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 165
  },
  {
    "id": "syn-166",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 166
  },
  {
    "id": "syn-167",
    "text": "Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 167
  },
  {
    "id": "syn-168",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 168
  },
  {
    "id": "syn-169",
    "text": "Staff members spoke respectfully and guided our family members through the billing and counter steps. Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 169
  },
  {
    "id": "syn-170",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 170
  },
  {
    "id": "syn-171",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 171
  },
  {
    "id": "syn-172",
    "text": "Powergunj branch me doctor consultation ke liye gaye the. Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 172
  },
  {
    "id": "syn-173",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 173
  },
  {
    "id": "syn-174",
    "text": "Stayed in the day-care ward for observation and treatment. Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 174
  },
  {
    "id": "syn-175",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 175
  },
  {
    "id": "syn-176",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 176
  },
  {
    "id": "syn-177",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 177
  },
  {
    "id": "syn-178",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 178
  },
  {
    "id": "syn-179",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 179
  },
  {
    "id": "syn-180",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 180
  },
  {
    "id": "syn-181",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 181
  },
  {
    "id": "syn-182",
    "text": "Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 182
  },
  {
    "id": "syn-183",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 183
  },
  {
    "id": "syn-184",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. Overall, it was a dependable and comforting healthcare experience for our family.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 184
  },
  {
    "id": "syn-185",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 185
  },
  {
    "id": "syn-186",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 186
  },
  {
    "id": "syn-187",
    "text": "Bachhe ki sudden tabiyat kharab hone par hospital le gaye. Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 187
  },
  {
    "id": "syn-188",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 188
  },
  {
    "id": "syn-189",
    "text": "Reached the hospital emergency after a minor road slip in the evening. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 189
  },
  {
    "id": "syn-190",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 190
  },
  {
    "id": "syn-191",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 191
  },
  {
    "id": "syn-192",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 192
  },
  {
    "id": "syn-193",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 193
  },
  {
    "id": "syn-194",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 194
  },
  {
    "id": "syn-195",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 195
  },
  {
    "id": "syn-196",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 196
  },
  {
    "id": "syn-197",
    "text": "Discharge time par billing counter par thoda time laga but explanation clear tha. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 197
  },
  {
    "id": "syn-198",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 198
  },
  {
    "id": "syn-199",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The patient recovered comfortably and we are thankful for the timely medical assistance.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 199
  },
  {
    "id": "syn-200",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 200
  },
  {
    "id": "syn-201",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 201
  },
  {
    "id": "syn-202",
    "text": "Night me emergency case ke liye hospital pahuche the. Duty staff ne immediately respond kiya aur primary treatment start kar diya. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 202
  },
  {
    "id": "syn-203",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 203
  },
  {
    "id": "syn-204",
    "text": "We visited Janta Hospital in Powergunj for a routine morning consultation. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We appreciated the respectful conduct of the clinical team and the reasonable billing.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 204
  },
  {
    "id": "syn-205",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 205
  },
  {
    "id": "syn-206",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 206
  },
  {
    "id": "syn-207",
    "text": "Morning me OPD card banwa kar doctor se mile. Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 207
  },
  {
    "id": "syn-208",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 208
  },
  {
    "id": "syn-209",
    "text": "Brought an elderly family member to the hospital for a general medical checkup. The token queue was reasonably well managed and we were called within a normal waiting window.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 209
  },
  {
    "id": "syn-210",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 210
  },
  {
    "id": "syn-211",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 211
  },
  {
    "id": "syn-212",
    "text": "Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 212
  },
  {
    "id": "syn-213",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 213
  },
  {
    "id": "syn-214",
    "text": "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 214
  },
  {
    "id": "syn-215",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 215
  },
  {
    "id": "syn-216",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 216
  },
  {
    "id": "syn-217",
    "text": "Routine checkup aur medicines lene ke liye gaye the. Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 217
  },
  {
    "id": "syn-218",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 218
  },
  {
    "id": "syn-219",
    "text": "Had an outpatient consultation followed by pharmacy pickup at the hospital. Staff members spoke respectfully and guided our family members through the billing and counter steps. Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 219
  },
  {
    "id": "syn-220",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 220
  },
  {
    "id": "syn-221",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 221
  },
  {
    "id": "syn-222",
    "text": "Powergunj branch me doctor consultation ke liye gaye the. Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 222
  },
  {
    "id": "syn-223",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 223
  },
  {
    "id": "syn-224",
    "text": "Stayed in the day-care ward for observation and treatment. Hospital administration handled the admission paperwork smoothly and without creating confusion.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 224
  },
  {
    "id": "syn-225",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 225
  },
  {
    "id": "syn-226",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 226
  },
  {
    "id": "syn-227",
    "text": "Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 227
  },
  {
    "id": "syn-228",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 228
  },
  {
    "id": "syn-229",
    "text": "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We found the hospital clean, accessible, and run by attentive medical staff.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 229
  },
  {
    "id": "syn-230",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 230
  },
  {
    "id": "syn-231",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 231
  },
  {
    "id": "syn-232",
    "text": "Follow-up checkup ke liye purani slip lekar gaye the. Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 232
  },
  {
    "id": "syn-233",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 233
  },
  {
    "id": "syn-234",
    "text": "Attended the morning OPD clinic for a follow-up consultation. The token queue was reasonably well managed and we were called within a normal waiting window. Overall, it was a dependable and comforting healthcare experience for our family.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 234
  },
  {
    "id": "syn-235",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 235
  },
  {
    "id": "syn-236",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 236
  },
  {
    "id": "syn-237",
    "text": "Bachhe ki sudden tabiyat kharab hone par hospital le gaye. Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 237
  },
  {
    "id": "syn-238",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 238
  },
  {
    "id": "syn-239",
    "text": "Reached the hospital emergency after a minor road slip in the evening. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 239
  },
  {
    "id": "syn-240",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 240
  },
  {
    "id": "syn-241",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 241
  },
  {
    "id": "syn-242",
    "text": "Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 242
  },
  {
    "id": "syn-243",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 243
  },
  {
    "id": "syn-244",
    "text": "Staff members spoke respectfully and guided our family members through the billing and counter steps. Having emergency and medicine coverage available around the clock is a great local service.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 244
  },
  {
    "id": "syn-245",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 245
  },
  {
    "id": "syn-246",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 246
  },
  {
    "id": "syn-247",
    "text": "Sunday ko emergency section me dikhane gaye the. Discharge time par billing counter par thoda time laga but explanation clear tha. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 247
  },
  {
    "id": "syn-248",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 248
  },
  {
    "id": "syn-249",
    "text": "Visited Janta Hospital for blood pressure monitoring and prescription review. Hospital administration handled the admission paperwork smoothly and without creating confusion. The patient recovered comfortably and we are thankful for the timely medical assistance.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 249
  },
  {
    "id": "syn-250",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 250
  },
  {
    "id": "syn-251",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 251
  },
  {
    "id": "syn-252",
    "text": "Night me emergency case ke liye hospital pahuche the. Duty staff ne immediately respond kiya aur primary treatment start kar diya.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 252
  },
  {
    "id": "syn-253",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 253
  },
  {
    "id": "syn-254",
    "text": "We visited Janta Hospital in Powergunj for a routine morning consultation. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 254
  },
  {
    "id": "syn-255",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 255
  },
  {
    "id": "syn-256",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 256
  },
  {
    "id": "syn-257",
    "text": "Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 257
  },
  {
    "id": "syn-258",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 258
  },
  {
    "id": "syn-259",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 259
  },
  {
    "id": "syn-260",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 260
  },
  {
    "id": "syn-261",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 261
  },
  {
    "id": "syn-262",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 262
  },
  {
    "id": "syn-263",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 263
  },
  {
    "id": "syn-264",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 264
  },
  {
    "id": "syn-265",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 265
  },
  {
    "id": "syn-266",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 266
  },
  {
    "id": "syn-267",
    "text": "Routine checkup aur medicines lene ke liye gaye the. Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 267
  },
  {
    "id": "syn-268",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 268
  },
  {
    "id": "syn-269",
    "text": "Had an outpatient consultation followed by pharmacy pickup at the hospital. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 269
  },
  {
    "id": "syn-270",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 270
  },
  {
    "id": "syn-271",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 271
  },
  {
    "id": "syn-272",
    "text": "Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 272
  },
  {
    "id": "syn-273",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 273
  },
  {
    "id": "syn-274",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 274
  },
  {
    "id": "syn-275",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 275
  },
  {
    "id": "syn-276",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 276
  },
  {
    "id": "syn-277",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 277
  },
  {
    "id": "syn-278",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 278
  },
  {
    "id": "syn-279",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We found the hospital clean, accessible, and run by attentive medical staff.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 279
  },
  {
    "id": "syn-280",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 280
  },
  {
    "id": "syn-281",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 281
  },
  {
    "id": "syn-282",
    "text": "Follow-up checkup ke liye purani slip lekar gaye the. Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 282
  },
  {
    "id": "syn-283",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 283
  },
  {
    "id": "syn-284",
    "text": "Attended the morning OPD clinic for a follow-up consultation. The token queue was reasonably well managed and we were called within a normal waiting window.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 284
  },
  {
    "id": "syn-285",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 285
  },
  {
    "id": "syn-286",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 286
  },
  {
    "id": "syn-287",
    "text": "Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 287
  },
  {
    "id": "syn-288",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 288
  },
  {
    "id": "syn-289",
    "text": "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 289
  },
  {
    "id": "syn-290",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 290
  },
  {
    "id": "syn-291",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 291
  },
  {
    "id": "syn-292",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 292
  },
  {
    "id": "syn-293",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 293
  },
  {
    "id": "syn-294",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps. Having emergency and medicine coverage available around the clock is a great local service.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 294
  },
  {
    "id": "syn-295",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 295
  },
  {
    "id": "syn-296",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 296
  },
  {
    "id": "syn-297",
    "text": "Sunday ko emergency section me dikhane gaye the. Discharge time par billing counter par thoda time laga but explanation clear tha.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 297
  },
  {
    "id": "syn-298",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 298
  },
  {
    "id": "syn-299",
    "text": "Visited Janta Hospital for blood pressure monitoring and prescription review. Hospital administration handled the admission paperwork smoothly and without creating confusion.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 299
  },
  {
    "id": "syn-300",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 300
  },
  {
    "id": "syn-301",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 301
  },
  {
    "id": "syn-302",
    "text": "Duty staff ne immediately respond kiya aur primary treatment start kar diya. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 302
  },
  {
    "id": "syn-303",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 303
  },
  {
    "id": "syn-304",
    "text": "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We appreciated the respectful conduct of the clinical team and the reasonable billing.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 304
  },
  {
    "id": "syn-305",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 305
  },
  {
    "id": "syn-306",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 306
  },
  {
    "id": "syn-307",
    "text": "Morning me OPD card banwa kar doctor se mile. Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 307
  },
  {
    "id": "syn-308",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 308
  },
  {
    "id": "syn-309",
    "text": "Brought an elderly family member to the hospital for a general medical checkup. The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 309
  },
  {
    "id": "syn-310",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 310
  },
  {
    "id": "syn-311",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 311
  },
  {
    "id": "syn-312",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 312
  },
  {
    "id": "syn-313",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 313
  },
  {
    "id": "syn-314",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 314
  },
  {
    "id": "syn-315",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 315
  },
  {
    "id": "syn-316",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 316
  },
  {
    "id": "syn-317",
    "text": "Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 317
  },
  {
    "id": "syn-318",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 318
  },
  {
    "id": "syn-319",
    "text": "Staff members spoke respectfully and guided our family members through the billing and counter steps. Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 319
  },
  {
    "id": "syn-320",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 320
  },
  {
    "id": "syn-321",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 321
  },
  {
    "id": "syn-322",
    "text": "Powergunj branch me doctor consultation ke liye gaye the. Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 322
  },
  {
    "id": "syn-323",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 323
  },
  {
    "id": "syn-324",
    "text": "Stayed in the day-care ward for observation and treatment. Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 324
  },
  {
    "id": "syn-325",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 325
  },
  {
    "id": "syn-326",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 326
  },
  {
    "id": "syn-327",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 327
  },
  {
    "id": "syn-328",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 328
  },
  {
    "id": "syn-329",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 329
  },
  {
    "id": "syn-330",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 330
  },
  {
    "id": "syn-331",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 331
  },
  {
    "id": "syn-332",
    "text": "Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 332
  },
  {
    "id": "syn-333",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 333
  },
  {
    "id": "syn-334",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. Overall, it was a dependable and comforting healthcare experience for our family.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 334
  },
  {
    "id": "syn-335",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 335
  },
  {
    "id": "syn-336",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 336
  },
  {
    "id": "syn-337",
    "text": "Bachhe ki sudden tabiyat kharab hone par hospital le gaye. Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 337
  },
  {
    "id": "syn-338",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 338
  },
  {
    "id": "syn-339",
    "text": "Reached the hospital emergency after a minor road slip in the evening. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 339
  },
  {
    "id": "syn-340",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 340
  },
  {
    "id": "syn-341",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 341
  },
  {
    "id": "syn-342",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 342
  },
  {
    "id": "syn-343",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 343
  },
  {
    "id": "syn-344",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 344
  },
  {
    "id": "syn-345",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 345
  },
  {
    "id": "syn-346",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 346
  },
  {
    "id": "syn-347",
    "text": "Discharge time par billing counter par thoda time laga but explanation clear tha. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 347
  },
  {
    "id": "syn-348",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 348
  },
  {
    "id": "syn-349",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The patient recovered comfortably and we are thankful for the timely medical assistance.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 349
  },
  {
    "id": "syn-350",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 350
  },
  {
    "id": "syn-351",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 351
  },
  {
    "id": "syn-352",
    "text": "Night me emergency case ke liye hospital pahuche the. Duty staff ne immediately respond kiya aur primary treatment start kar diya. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 352
  },
  {
    "id": "syn-353",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 353
  },
  {
    "id": "syn-354",
    "text": "We visited Janta Hospital in Powergunj for a routine morning consultation. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We appreciated the respectful conduct of the clinical team and the reasonable billing.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 354
  },
  {
    "id": "syn-355",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 355
  },
  {
    "id": "syn-356",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 356
  },
  {
    "id": "syn-357",
    "text": "Morning me OPD card banwa kar doctor se mile. Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 357
  },
  {
    "id": "syn-358",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 358
  },
  {
    "id": "syn-359",
    "text": "Brought an elderly family member to the hospital for a general medical checkup. The token queue was reasonably well managed and we were called within a normal waiting window.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 359
  },
  {
    "id": "syn-360",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 360
  },
  {
    "id": "syn-361",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 361
  },
  {
    "id": "syn-362",
    "text": "Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 362
  },
  {
    "id": "syn-363",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 363
  },
  {
    "id": "syn-364",
    "text": "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 364
  },
  {
    "id": "syn-365",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 365
  },
  {
    "id": "syn-366",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 366
  },
  {
    "id": "syn-367",
    "text": "Routine checkup aur medicines lene ke liye gaye the. Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 367
  },
  {
    "id": "syn-368",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 368
  },
  {
    "id": "syn-369",
    "text": "Had an outpatient consultation followed by pharmacy pickup at the hospital. Staff members spoke respectfully and guided our family members through the billing and counter steps. Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 369
  },
  {
    "id": "syn-370",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 370
  },
  {
    "id": "syn-371",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 371
  },
  {
    "id": "syn-372",
    "text": "Powergunj branch me doctor consultation ke liye gaye the. Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 372
  },
  {
    "id": "syn-373",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 373
  },
  {
    "id": "syn-374",
    "text": "Stayed in the day-care ward for observation and treatment. Hospital administration handled the admission paperwork smoothly and without creating confusion.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 374
  },
  {
    "id": "syn-375",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 375
  },
  {
    "id": "syn-376",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 376
  },
  {
    "id": "syn-377",
    "text": "Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 377
  },
  {
    "id": "syn-378",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 378
  },
  {
    "id": "syn-379",
    "text": "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We found the hospital clean, accessible, and run by attentive medical staff.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 379
  },
  {
    "id": "syn-380",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 380
  },
  {
    "id": "syn-381",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 381
  },
  {
    "id": "syn-382",
    "text": "Follow-up checkup ke liye purani slip lekar gaye the. Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 382
  },
  {
    "id": "syn-383",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 383
  },
  {
    "id": "syn-384",
    "text": "Attended the morning OPD clinic for a follow-up consultation. The token queue was reasonably well managed and we were called within a normal waiting window. Overall, it was a dependable and comforting healthcare experience for our family.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 384
  },
  {
    "id": "syn-385",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 385
  },
  {
    "id": "syn-386",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 386
  },
  {
    "id": "syn-387",
    "text": "Bachhe ki sudden tabiyat kharab hone par hospital le gaye. Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 387
  },
  {
    "id": "syn-388",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 388
  },
  {
    "id": "syn-389",
    "text": "Reached the hospital emergency after a minor road slip in the evening. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 389
  },
  {
    "id": "syn-390",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 390
  },
  {
    "id": "syn-391",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 391
  },
  {
    "id": "syn-392",
    "text": "Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 392
  },
  {
    "id": "syn-393",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 393
  },
  {
    "id": "syn-394",
    "text": "Staff members spoke respectfully and guided our family members through the billing and counter steps. Having emergency and medicine coverage available around the clock is a great local service.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 394
  },
  {
    "id": "syn-395",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 395
  },
  {
    "id": "syn-396",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 396
  },
  {
    "id": "syn-397",
    "text": "Sunday ko emergency section me dikhane gaye the. Discharge time par billing counter par thoda time laga but explanation clear tha. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 397
  },
  {
    "id": "syn-398",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 398
  },
  {
    "id": "syn-399",
    "text": "Visited Janta Hospital for blood pressure monitoring and prescription review. Hospital administration handled the admission paperwork smoothly and without creating confusion. The patient recovered comfortably and we are thankful for the timely medical assistance.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 399
  },
  {
    "id": "syn-400",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 400
  },
  {
    "id": "syn-401",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 401
  },
  {
    "id": "syn-402",
    "text": "Night me emergency case ke liye hospital pahuche the. Duty staff ne immediately respond kiya aur primary treatment start kar diya.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 402
  },
  {
    "id": "syn-403",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 403
  },
  {
    "id": "syn-404",
    "text": "We visited Janta Hospital in Powergunj for a routine morning consultation. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 404
  },
  {
    "id": "syn-405",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 405
  },
  {
    "id": "syn-406",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 406
  },
  {
    "id": "syn-407",
    "text": "Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 407
  },
  {
    "id": "syn-408",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 408
  },
  {
    "id": "syn-409",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 409
  },
  {
    "id": "syn-410",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 410
  },
  {
    "id": "syn-411",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 411
  },
  {
    "id": "syn-412",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 412
  },
  {
    "id": "syn-413",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 413
  },
  {
    "id": "syn-414",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. Basic facilities are solid; minor improvements to the inquiry counter would make it even better.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 414
  },
  {
    "id": "syn-415",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 415
  },
  {
    "id": "syn-416",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 416
  },
  {
    "id": "syn-417",
    "text": "Routine checkup aur medicines lene ke liye gaye the. Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 417
  },
  {
    "id": "syn-418",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 418
  },
  {
    "id": "syn-419",
    "text": "Had an outpatient consultation followed by pharmacy pickup at the hospital. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 419
  },
  {
    "id": "syn-420",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 420
  },
  {
    "id": "syn-421",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 421
  },
  {
    "id": "syn-422",
    "text": "Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 422
  },
  {
    "id": "syn-423",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 423
  },
  {
    "id": "syn-424",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 424
  },
  {
    "id": "syn-425",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 425
  },
  {
    "id": "syn-426",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 426
  },
  {
    "id": "syn-427",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 427
  },
  {
    "id": "syn-428",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 428
  },
  {
    "id": "syn-429",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We found the hospital clean, accessible, and run by attentive medical staff.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 429
  },
  {
    "id": "syn-430",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 430
  },
  {
    "id": "syn-431",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 431
  },
  {
    "id": "syn-432",
    "text": "Follow-up checkup ke liye purani slip lekar gaye the. Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 432
  },
  {
    "id": "syn-433",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 433
  },
  {
    "id": "syn-434",
    "text": "Attended the morning OPD clinic for a follow-up consultation. The token queue was reasonably well managed and we were called within a normal waiting window.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 434
  },
  {
    "id": "syn-435",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 435
  },
  {
    "id": "syn-436",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 436
  },
  {
    "id": "syn-437",
    "text": "Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 437
  },
  {
    "id": "syn-438",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 438
  },
  {
    "id": "syn-439",
    "text": "Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 439
  },
  {
    "id": "syn-440",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 440
  },
  {
    "id": "syn-441",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 441
  },
  {
    "id": "syn-442",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 442
  },
  {
    "id": "syn-443",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 443
  },
  {
    "id": "syn-444",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps. Having emergency and medicine coverage available around the clock is a great local service.",
    "language": "en",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 444
  },
  {
    "id": "syn-445",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 445
  },
  {
    "id": "syn-446",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 446
  },
  {
    "id": "syn-447",
    "text": "Sunday ko emergency section me dikhane gaye the. Discharge time par billing counter par thoda time laga but explanation clear tha.",
    "language": "hinglish",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 447
  },
  {
    "id": "syn-448",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 448
  },
  {
    "id": "syn-449",
    "text": "Visited Janta Hospital for blood pressure monitoring and prescription review. Hospital administration handled the admission paperwork smoothly and without creating confusion.",
    "language": "en",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 449
  },
  {
    "id": "syn-450",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 450
  },
  {
    "id": "syn-451",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 451
  },
  {
    "id": "syn-452",
    "text": "Duty staff ne immediately respond kiya aur primary treatment start kar diya. Staff coordination acha tha aur treatment se kafi relief mila.",
    "language": "hinglish",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 452
  },
  {
    "id": "syn-453",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 453
  },
  {
    "id": "syn-454",
    "text": "The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay. We appreciated the respectful conduct of the clinical team and the reasonable billing.",
    "language": "en",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 454
  },
  {
    "id": "syn-455",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 455
  },
  {
    "id": "syn-456",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 456
  },
  {
    "id": "syn-457",
    "text": "Morning me OPD card banwa kar doctor se mile. Reception staff ne slip quickly generate kar di aur doctor cabin ka rasta bataya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 457
  },
  {
    "id": "syn-458",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 458
  },
  {
    "id": "syn-459",
    "text": "Brought an elderly family member to the hospital for a general medical checkup. The token queue was reasonably well managed and we were called within a normal waiting window. The clear communication from the doctor gave our family genuine peace of mind.",
    "language": "en",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 459
  },
  {
    "id": "syn-460",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 460
  },
  {
    "id": "syn-461",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 461
  },
  {
    "id": "syn-462",
    "text": "Mera relative do din ke liye ward me admit tha. Staff ka behavior friendly aur respectful tha, family ko panic nahi hone diya.",
    "language": "hinglish",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 462
  },
  {
    "id": "syn-463",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 463
  },
  {
    "id": "syn-464",
    "text": "Visited the emergency section late at night due to sudden illness. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga.",
    "language": "en",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 464
  },
  {
    "id": "syn-465",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 465
  },
  {
    "id": "syn-466",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 466
  },
  {
    "id": "syn-467",
    "text": "Doctor ne patient ki problem ko calmly suna aur zaroori medicines prescribe ki. Basic facilities theek hain, reception par phone handling thoda aur better ho sakta hai.",
    "language": "hinglish",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 467
  },
  {
    "id": "syn-468",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 468
  },
  {
    "id": "syn-469",
    "text": "Staff members spoke respectfully and guided our family members through the billing and counter steps. Seating arrangements in the main waiting corridor could be slightly expanded during peak hours.",
    "language": "en",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 469
  },
  {
    "id": "syn-470",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 470
  },
  {
    "id": "syn-471",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 471
  },
  {
    "id": "syn-472",
    "text": "Powergunj branch me doctor consultation ke liye gaye the. Token system ki wajah se queue maintain rahi aur aaram se consultation ho gaya. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 472
  },
  {
    "id": "syn-473",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 473
  },
  {
    "id": "syn-474",
    "text": "Stayed in the day-care ward for observation and treatment. Hospital administration handled the admission paperwork smoothly and without creating confusion. The discharge process could be streamlined a bit to save waiting time for families.",
    "language": "en",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 474
  },
  {
    "id": "syn-475",
    "text": "दोपहर के समय ओपीडी परामर्श के लिए अस्पताल गए थे। अस्पताल के काउंटर से लगभग सभी जरूरी दवाएं आसानी से मिल गईं।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 475
  },
  {
    "id": "syn-476",
    "text": "वार्ड में पंखा और रोशनी का इंतजाम ठीक था, मरीज आराम से सो सका। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 476
  },
  {
    "id": "syn-477",
    "text": "Kuru road se auto pakad kar hospital pahuche the. Overall treatment charges Lohardaga ke private clinics ke comparison me reasonable the.",
    "language": "hinglish",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 477
  },
  {
    "id": "syn-478",
    "text": "पिछले हफ्ते यहाँ मरीज दो दिन तक भर्ती था। डॉक्टर ने बहुत सरल भाषा में समझाया कि क्या खाना है और क्या नहीं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Ward maintenance",
      "Family support"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 478
  },
  {
    "id": "syn-479",
    "text": "Came in from a nearby village to consult the duty physician. The on-duty medical officer attended promptly and initiated primary medical care without unnecessary delay.",
    "language": "en",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 479
  },
  {
    "id": "syn-480",
    "text": "दवा और सामान्य जांच के लिए हम नियमित यहाँ आते हैं। अस्पताल में शांति का माहौल था, ज्यादा शोर-शराबा नहीं दिखा।",
    "language": "hi",
    "categories": [
      "Patient privacy",
      "Doctor consultation"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 480
  },
  {
    "id": "syn-481",
    "text": "डॉक्टर साहब ने बहुत शांति से बैठकर एक-एक बात सुनी और समझाई। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Doctor consultation",
      "Patient care"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 481
  },
  {
    "id": "syn-482",
    "text": "Doctor ne dietary precautions aur rest ke baare me simple words me guide kiya. Doctor sahab ka guidance bahut reassuring tha.",
    "language": "hinglish",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 482
  },
  {
    "id": "syn-483",
    "text": "बच्चे को दिखाने के लिए सुबह टोकन काउंटर पर पहुंचे थे। वार्ड में साफ-सफाई ठीक थी और बेडशीट भी समय पर बदली गई। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Emergency service",
      "Night service"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 483
  },
  {
    "id": "syn-484",
    "text": "The token queue was reasonably well managed and we were called within a normal waiting window. Overall, it was a dependable and comforting healthcare experience for our family.",
    "language": "en",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 484
  },
  {
    "id": "syn-485",
    "text": "हॉस्पिटल में प्राथमिक इलाज के लिए तुरंत पहुँचे। रिसेप्शन पर पर्ची तुरंत बन गई, पर डॉक्टर केबिन के बाहर थोड़ी भीड़ थी।",
    "language": "hi",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 485
  },
  {
    "id": "syn-486",
    "text": "डॉक्टर ने कोई फालतू दवा या जांच नहीं लिखी, सिर्फ जरूरी चीजें बताईं। लोहरदगा में सामान्य बीमारी के लिए यह एक भरोसेमंद अस्पताल है।",
    "language": "hi",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 486
  },
  {
    "id": "syn-487",
    "text": "Bachhe ki sudden tabiyat kharab hone par hospital le gaye. Ward me bed aur sheet clean thi aur nursing care time par mil rahi thi. Hum log treatment aur staff support se fully satisfied hain.",
    "language": "hinglish",
    "categories": [
      "Staff behaviour",
      "Nursing care"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 487
  },
  {
    "id": "syn-488",
    "text": "गाँव से ऑटो करके हम लोग सीधे जनता अस्पताल पहुँचे। इमरजेंसी में तुरंत प्राथमिक देखभाल मिल गई जिससे मरीज को आराम मिला। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 488
  },
  {
    "id": "syn-489",
    "text": "Reached the hospital emergency after a minor road slip in the evening. Treatment and consultation charges were transparent, fair, and very reasonable for Lohardaga. A reliable option for general healthcare and 24-hour medical response in Lohardaga.",
    "language": "en",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 489
  },
  {
    "id": "syn-490",
    "text": "रविवार को ओपीडी में डॉक्टर साहब से मिलने गए थे। बिलिंग काउंटर पर सभी खर्चों की रसीद साफ-साफ बनाकर दी गई।",
    "language": "hi",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 490
  },
  {
    "id": "syn-491",
    "text": "स्टाफ ने मरीज के साथ आए परिवार के लोगों का भी पूरा ध्यान रखा। हम अपने जानने वालों को भी यहाँ दिखाने की सलाह देंगे।",
    "language": "hi",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "mixed",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 491
  },
  {
    "id": "syn-492",
    "text": "Afternoon me general medicine OPD attend ki. Hospital pharmacy se almost sabhi medicines ek hi jagah mil gayi.",
    "language": "hinglish",
    "categories": [
      "Waiting time",
      "OPD timing"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 492
  },
  {
    "id": "syn-493",
    "text": "सामान्य चेकअप और बीपी जांच के लिए यहाँ आए थे। ऑन-कॉल डॉक्टर को बुलाया गया और वो कुछ ही देर में अस्पताल पहुंच गए। डॉक्टर साहब का स्वभाव बहुत सरल और आत्मीय था।",
    "language": "hi",
    "categories": [
      "Discharge process",
      "Billing process"
    ],
    "sentiment": "constructive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 493
  },
  {
    "id": "syn-494",
    "text": "Went to the hospital reception to inquire about doctor consultation timings. Staff members spoke respectfully and guided our family members through the billing and counter steps.",
    "language": "en",
    "categories": [
      "Cleanliness",
      "Hygiene"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 494
  },
  {
    "id": "syn-495",
    "text": "पावरगंज स्थित जनता अस्पताल में हम पहली बार गए थे। ड्यूटी पर मौजूद डॉक्टर और सिस्टर ने बिना किसी देरी के मरीज को देखा।",
    "language": "hi",
    "categories": [
      "Medicine availability",
      "Hospital facilities"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 495
  },
  {
    "id": "syn-496",
    "text": "टोकन मिलने के बाद लगभग पंद्रह-बीस मिनट अपनी बारी का इंतजार करना पड़ा। स्टाफ के सहयोग के लिए हम पूरे अस्पताल का धन्यवाद करते हैं।",
    "language": "hi",
    "categories": [
      "Hospital location",
      "Patient comfort"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 496
  },
  {
    "id": "syn-497",
    "text": "Discharge time par billing counter par thoda time laga but explanation clear tha. Waiting area me thoda air circulation aur seating improve kiya ja sakta hai.",
    "language": "hinglish",
    "categories": [
      "Treatment cost",
      "Hospital charges"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 497
  },
  {
    "id": "syn-498",
    "text": "घर में बुजुर्ग की अचानक तबीयत खराब होने पर यहाँ ले आए। नर्सिंग स्टाफ का बात करने का तरीका बहुत विनम्र और मददगार लगा। रात के समय ऐसी सेवा मिलना यहाँ के लोगों के लिए बहुत राहत की बात है।",
    "language": "hi",
    "categories": [
      "Experienced staff",
      "Doctor availability"
    ],
    "sentiment": "neutral",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 498
  },
  {
    "id": "syn-499",
    "text": "Hospital administration handled the admission paperwork smoothly and without creating confusion. The patient recovered comfortably and we are thankful for the timely medical assistance.",
    "language": "en",
    "categories": [
      "Reception staff",
      "Communication"
    ],
    "sentiment": "positive",
    "sourceType": "synthetic",
    "isApproved": false,
    "index": 499
  }
];
