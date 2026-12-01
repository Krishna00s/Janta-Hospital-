/**
 * Canonical Hospital Fact Ledger & Configuration
 * Verified against official hospital signboard, building imagery, and confirmed hospital contact.
 */

export interface FactField<T> {
  value: T;
  status: "verified" | "pending";
  notes?: string;
  source?: string;
}

export const hospitalConfig = {
  // Hospital Identity
  name: {
    value: "Janta Hospital",
    status: "verified",
    source: "Official illuminated building signboard, Powergunj, Lohardaga",
  } as FactField<string>,

  locationName: "LOHARDAGA",
  eyebrow: "JANTA HOSPITAL · LOHARDAGA",
  draftHeadline: "आपकी सेहत, हमारी ज़िम्मेदारी।",

  // Institutional Positioning Statement
  positioningStatement:
    "Multispeciality healthcare in Lohardaga, bringing together general physicians, on-call specialists, emergency care, surgical services, ICU facilities and inpatient care.",

  // Factual Short Intro in accessible Hindi/English
  shortIntro:
    "Lohardaga के Powergunj में 24/7 Emergency, ICU देखभाल, OPD परामर्श, General Ward, विशेषज्ञ डॉक्टर्स और Pharmacy एक ही जगह।",

  // Contact Information
  // Primary Hospital Line (+91 93419 00715): General Enquiries, Reception, OPD, Doctor Availability, WhatsApp
  // Secondary & Emergency Line (+91 93083 48606): 24/7 Emergency Care, Urgent First Aid, Duty Doctor Response
  contact: {
    primary: {
      value: "+919341900715",
      rawDigits: "9341900715",
      formatted: "+91 93419 00715",
      href: "tel:+919341900715",
      label: "Hospital Enquiries",
      status: "verified" as const,
      source: "Official hospital administration confirmed primary contact line",
    },
    emergency: {
      value: "+919308348606",
      rawDigits: "9308348606",
      formatted: "+91 93083 48606",
      href: "tel:+919308348606",
      label: "Emergency Contact",
      status: "verified" as const,
      source: "Official 24-hour acute and emergency response line",
    },
    phone: {
      value: "+919341900715",
      rawDigits: "9341900715",
      formatted: "+91 93419 00715",
      href: "tel:+919341900715",
      display: "Call Now",
      emergencyFormatted: "+91 93083 48606",
      emergencyValue: "+919308348606",
      emergencyHref: "tel:+919308348606",
      alternatePhones: ["8340678334", "8825389125"],
      status: "verified" as const,
      source: "Hospital administration confirmed primary contact line",
    },
    mapsUrl: {
      value:
        process.env.NEXT_PUBLIC_HOSPITAL_MAPS_URL ||
        "https://maps.app.goo.gl/VETU3wJP8DgVGKbp7?g_st=aw",
      status: "verified" as const,
    },
    whatsapp: {
      value: "9341900715",
      formatted: "+91 93419 00715",
      link: "https://wa.me/919341900715",
      status: "verified" as const,
    },
  },

  // Official OPD & Hospital Timings Schedule (Verified Single Source of Truth)
  opdSchedule: {
    days: "Monday to Saturday",
    daysHindi: "सोमवार से शनिवार",
    hours: "10:00 AM – 6:00 PM",
    hoursHindi: "सुबह 10:00 बजे से शाम 6:00 बजे तक",
    sunday: "Closed",
    sundayHindi: "रविवार: OPD बंद",
    emergencyAvailability: "Available 24/7 (365 Days)",
    emergencyAvailabilityHindi: "इमरजेंसी सेवा 24 घंटे सातों दिन (365 दिन) खुली है",
    summary: "Monday to Saturday: 10:00 AM – 6:00 PM • Sunday: Closed • Emergency: 24/7",
    status: "verified" as const,
    source: "Hospital management confirmed official OPD schedule",
  },

  // Location Details (Official hospital address)
  location: {
    town: "Lohardaga",
    district: "Lohardaga",
    state: "Jharkhand",
    pin: "835302",
    country: "India",
    area: "Powergunj",
    street: "Main Road",
    landmark: "near Head Post Office / Close to Main Bus Stand",
    cardTitle: "Main Road, near Head Post Office",
    cardSubtext: "Powergunj, Lohardaga – 835302",
    fullAddress:
      "Main Road, near Head Post Office, Powergunj, Lohardaga, Jharkhand – 835302, India",
    directionsNote:
      "Main Road पर Head Post Office के पास, Powergunj, Lohardaga Main Bus Stand से केवल 5 मिनट की पैदल दूरी पर।",
    status: "verified" as const,
  },

  // Hero Feature Pills (as approved in design references)
  heroFeatures: [
    {
      title: "OPD",
      subtitle: "Consultation",
      icon: "stethoscope",
    },
    {
      title: "General",
      subtitle: "Medicine",
      icon: "plus-circle",
    },
    {
      title: "Patient",
      subtitle: "Guidance",
      icon: "users",
    },
  ],

  // Real Imagery Assets (All derived directly from authorized hospital photography)
  imagery: {
    exterior: {
      src: "/images/janta-hospital-night-exterior.webp",
      fallbackSrc: "/images/janta-hospital-night-exterior.png",
      alt: "Nighttime illuminated facade and entrance of Janta Hospital Lohardaga with active 24-hour reception and pharmacy",
      width: 1536,
      height: 1024,
    },
    gallery: {
      entrance: {
        src: "/images/gallery-entrance.webp",
        alt: "Ground-floor reception entryway and patient ramp at Janta Hospital, Lohardaga",
        caption: "Main Veranda & Reception Entry",
        tag: "Ground Floor Access",
      },
      staircase: {
        src: "/images/gallery-staircase.webp",
        alt: "Hospital staircase and clinical consultation corridor access at Janta Hospital",
        caption: "Clinical Corridor & Floor Access",
        tag: "Hospital Facility",
      },
      signboard: {
        src: "/images/gallery-signboard.webp",
        alt: "Official hospital signboard displaying doctor timings and verified registrations",
        caption: "Official Signboard & Timings",
        tag: "Verified Information",
      },
      pharmacy: {
        src: "/images/gallery-pharmacy.webp",
        alt: "On-site medicine dispensary counter at Janta Hospital front porch",
        caption: "On-Site Pharmacy & Medicine Counter",
        tag: "Essential Pharmacy",
      },
    },
  },

  // Operational Services (Verified from hospital physical premises & confirmed facts)
  services: [
    {
      id: "emergency-care",
      title: "24/7 Emergency Care",
      shortDescription:
        "अचानक तबीयत खराब होने, चोट या दर्द में तुरंत प्राथमिक इलाज और emergency support।",
      status: "verified" as const,
      badge: "24/7 Emergency",
      icon: "activity",
      actionText: "Emergency Call",
      actionHref: "tel:+919308348606",
    },
    {
      id: "opd-consultations",
      title: "OPD Consultation",
      shortDescription:
        "बुखार, सर्दी, पेट दर्द और सामान्य बीमारियों के लिए रोज़ाना सुबह-शाम Doctor से सलाह।",
      status: "verified" as const,
      badge: "Daily OPD",
      icon: "stethoscope",
      actionText: "Check OPD Timing",
      actionHref: "tel:+919341900715",
    },
    {
      id: "general-medicine",
      title: "General Medicine",
      shortDescription:
        "बीमारियों की सही जाँच, प्राथमिक उपचार और BP / Sugar की नियमित देखभाल।",
      status: "verified" as const,
      badge: "Primary Care",
      icon: "heart-pulse",
      actionText: "Call for Details",
      actionHref: "tel:+919341900715",
    },
    {
      id: "pharmacy-counter",
      title: "Hospital Pharmacy (24/7)",
      shortDescription:
        "Doctor द्वारा लिखी गई सभी ज़रूरी medicines 24 घंटे front porch pharmacy counter पर उपलब्ध। पूछताछ रिसेप्शन (+91 9341900715) पर।",
      status: "verified" as const,
      badge: "24/7 Pharmacy",
      icon: "pill",
      actionText: "Contact Pharmacy",
      actionHref: "tel:+919341900715",
    },
    {
      id: "minor-procedures",
      title: "Dressing & Injection",
      shortDescription:
        "घाव की antiseptic dressing, पट्टी बदलना, injection और routine checkup।",
      status: "verified" as const,
      badge: "Dressing",
      icon: "band-aid",
      actionText: "View Details",
      actionHref: "tel:+919341900715",
    },
    {
      id: "patient-guidance",
      title: "Patient Guidance & Support",
      shortDescription:
        "Doctor का समय, Token और ज़रूरत पड़ने पर Ranchi के बड़े अस्पतालों के लिए सही सलाह।",
      status: "verified" as const,
      badge: "Patient Guidance",
      icon: "compass",
      actionText: "Call Reception",
      actionHref: "tel:+919341900715",
    },
  ],

  // Medical Team & Availability Configuration
  medicalTeam: {
    title: "हमारे Doctors",
    subtitle:
      "Lohardaga में आपकी सेहत की देखभाल के लिए समर्पित अनुभवी Doctors और Staff।",
    verificationNotice:
      "Doctors के मिलने का समय और Token रोज़ सुबह Reception Desk पर तय होते हैं। आने से पहले Phone करके ज़रूर पता कर लें।",
    consultationPhone: "+91 93419 00715",
    departments: [
      {
        role: "General Medicine & OPD",
        availability: "Daily OPD (Call Reception for Timing)",
        scope: "बुखार, सर्दी, कमज़ोरी और सामान्य बीमारियों की जाँच और इलाज।",
      },
      {
        role: "24-Hour Emergency Medical Officer",
        availability: "24/7 On Duty",
        scope: "अचानक चोट या आपातकालीन स्थिति में तुरंत प्राथमिक देखभाल।",
      },
      {
        role: "Visiting Specialists",
        availability: "On-call Specialists",
        scope: "विशेषज्ञ Doctors से सलाह — पहले Token लेना ज़रूरी।",
      },
    ],
  },

  // Hospital Facilities Walkthrough
  facilities: [
    {
      id: "fac-entrance",
      title: "आसान Ground-Floor प्रवेश",
      description:
        "मरीज़ों के लिए आसान सीढ़ियाँ, रैंप और बैठने की साफ़-सुथरी जगह।",
      highlight: "Ground Floor",
    },
    {
      id: "fac-emergency",
      title: "24 घंटे Emergency वार्ड",
      description:
        "ऑक्सीजन, प्राथमिक जाँच और तुरंत इलाज के लिए हमेशा तैयार व्यवस्था।",
      highlight: "24 घंटे चालू",
    },
    {
      id: "fac-pharmacy",
      title: "Hospital में दवा की दुकान",
      description:
        "Doctor को दिखाने के तुरंत बाद यहीं से सभी ज़रूरी दवाएँ मिल जाती हैं।",
      highlight: "दवा काउंटर",
    },
    {
      id: "fac-consultation",
      title: "साफ़-सुथरे OPD कमरे",
      description:
        "मरीज़ों की सुविधा और एकांत के लिए साफ़ और हवादार कमरे।",
      highlight: "साफ़ और सुरक्षित",
    },
    {
      id: "fac-location",
      title: "Lohardaga के मुख्य केंद्र में",
      description:
        "Main Road, Powergunj में Head Post Office के पास और Main Bus Stand के निकट।",
      highlight: "Main Road",
    },
  ],

  // Confirmed Hospital Infrastructure & Clinical Facilities (Single Source of Truth)
  infrastructure: [
    {
      id: "icu",
      name: "Intensive Care Unit (ICU)",
      hindiLabel: "आईसीयू एवं क्रिटिकल केयर",
      category: "Emergency & Critical Care" as const,
      patientDescription:
        "Dedicated physical ICU facility supporting critical care supervision, continuous patient monitoring, and acute medical stabilization.",
      verificationStatus: "verified" as const,
      availability: "Critical care supervision & monitoring • Inquire via Emergency / Reception",
      locationClassification: "on-site" as const,
      serviceHref: "/services/critical-care",
      associatedSpecialties: ["General Medicine", "Emergency Care", "Anaesthesia", "Neurosurgery"],
      imageSrc: null as string | null,
      imageAlt: null as string | null,
      iconKey: "heart-pulse" as const,
    },
    {
      id: "general-ward",
      name: "General Inpatient Ward",
      hindiLabel: "सामान्य भर्ती वार्ड",
      category: "Inpatient & Recovery" as const,
      patientDescription:
        "General inpatient ward supporting admitted patients who require ongoing medical treatment, clinical observation, and supervised recovery.",
      verificationStatus: "verified" as const,
      availability: "Inpatient admission & medical care • Confirm via Reception",
      locationClassification: "on-site" as const,
      serviceHref: "/services/inpatient-care",
      associatedSpecialties: ["General Medicine", "General Surgery", "Orthopaedics"],
      imageSrc: null as string | null,
      imageAlt: null as string | null,
      iconKey: "bed-double" as const,
    },
    {
      id: "post-op-recovery",
      name: "Post-operative Recovery & Observation",
      hindiLabel: "ऑपरेशन उपरांत रिकवरी एवं निगरानी",
      category: "Inpatient & Recovery" as const,
      patientDescription:
        "Ward area designated for patient monitoring and supervised recovery following surgical procedures or significant clinical interventions.",
      verificationStatus: "pending_designation" as const,
      pendingNote: "Exact formal ward designation is pending confirmation by management.",
      availability: "Supervised post-intervention monitoring",
      locationClassification: "on-site" as const,
      serviceHref: "/services/inpatient-care",
      associatedSpecialties: ["General Surgery", "Orthopaedics", "Anaesthesia"],
      imageSrc: null as string | null,
      imageAlt: null as string | null,
      iconKey: "activity" as const,
    },
    {
      id: "general-opd",
      name: "General Outpatient Department (OPD)",
      hindiLabel: "ओपीडी परामर्श सुविधा",
      category: "Outpatient & Clinical Support" as const,
      patientDescription:
        "Scheduled outpatient consultation rooms with resident physicians and coordinated on-call specialist clinics on Ground Floor access.",
      verificationStatus: "verified" as const,
      availability: "Monday–Saturday: 10:00 AM – 6:00 PM • Sunday: Closed",
      locationClassification: "on-site" as const,
      serviceHref: "/services/general-medicine",
      associatedSpecialties: ["General Physicians", "Visiting Specialists"],
      imageSrc: "/images/gallery-entrance.webp",
      imageAlt: "Ground-floor reception entryway leading to outpatient consultation rooms at Janta Hospital",
      iconKey: "stethoscope" as const,
    },
    {
      id: "emergency-care",
      name: "24/7 Emergency Care",
      hindiLabel: "24 घंटे आपातकालीन सेवा",
      category: "Emergency & Critical Care" as const,
      patientDescription:
        "Round-the-clock emergency reception, trauma triage, primary vital stabilization, and duty doctor response 365 days a year.",
      verificationStatus: "verified" as const,
      availability: "Available 24/7 (365 Days)",
      locationClassification: "on-site" as const,
      serviceHref: "/emergency",
      associatedSpecialties: ["Emergency Care", "General Physicians", "Neurosurgery"],
      imageSrc: "/images/gallery-entrance.webp",
      imageAlt: "24-hour ground-floor emergency ramp and reception entrance at Janta Hospital Lohardaga",
      iconKey: "siren" as const,
    },
    {
      id: "hospital-pharmacy",
      name: "Hospital Pharmacy (24/7)",
      hindiLabel: "24 घंटे अस्पताल फार्मेसी",
      category: "Outpatient & Clinical Support" as const,
      patientDescription:
        "On-site front porch medicine dispensary operating round the clock for prescribed medications, emergency injectables, and dressing supplies.",
      verificationStatus: "verified" as const,
      availability: "Open 24 Hours • 7 Days a Week",
      locationClassification: "on-site" as const,
      serviceHref: "/services/pharmacy",
      associatedSpecialties: ["General Medicine", "Emergency Care", "Surgical Services"],
      imageSrc: "/images/gallery-pharmacy.webp",
      imageAlt: "24/7 on-site medicine dispensary counter at Janta Hospital front porch",
      iconKey: "pill" as const,
    },
  ],

  // External Diagnostic Access (Strictly External — Not an On-Site Hospital Facility)
  externalDiagnostics: {
    id: "nearby-xray",
    name: "Nearby External X-ray Access",
    hindiLabel: "निकटवर्ती एक्स-रे सुविधा (~150 मीटर)",
    locationClassification: "external" as const,
    distanceNote: "Approximately 150 metres from Janta Hospital",
    description:
      "Nearby X-ray services are accessible approximately 150 metres from the hospital. Contact reception for assistance with diagnostic arrangements.",
    patientGuidance:
      "एक्स-रे जाँच की सुविधा अस्पताल से लगभग 150 मीटर की दूरी पर निकटवर्ती बाहरी केंद्र पर उपलब्ध है। जाँच संबंधी मार्गदर्शन के लिए रिसेप्शन पर संपर्क करें।",
    verificationStatus: "verified_external_access" as const,
    isHospitalOwned: false,
  },

  // Patient Care Pathway (General Care Sequence — Not a Guaranteed Treatment Sequence)
  carePathway: [
    {
      step: 1,
      title: "Reception & Assessment",
      description: "Ground-floor registration, OPD token issuance, or urgent emergency triage.",
    },
    {
      step: 2,
      title: "Doctor Consultation",
      description: "Clinical evaluation by resident general physicians or on-duty medical officers.",
    },
    {
      step: 3,
      title: "Specialist Coordination",
      description: "Scheduled on-call specialist input arranged by reception when clinically required.",
    },
    {
      step: 4,
      title: "Treatment or Admission",
      description: "Outpatient medication, procedural care, general ward, or ICU care as appropriate.",
    },
    {
      step: 5,
      title: "Monitoring & Recovery",
      description: "Ongoing supervision, post-operative observation, and follow-up guidance.",
    },
  ],
};

/**
 * Pending Hospital Verification Ledger (For Internal Management Review Only)
 * Strictly kept separate from publicly published verified facts until ratified
 * by hospital administration.
 */
export const pendingInstitutionalRecords = {
  establishmentYearFromSignage: {
    value: "2019",
    status: "pending_verification" as const,
    source: "Older hospital entrance signage & crest",
    notes: "Store as pending verification until formally verified for public institutional ledger display.",
  },
  registrationNumberFromSignage: {
    value: "2035600207",
    status: "pending_verification" as const,
    source: "Older hospital signage board",
    notes: "Awaiting formal administrative verification prior to public display.",
  },
  postOperativeWardDesignation: {
    value: "Post-operative Recovery & Observation",
    status: "pending_verification" as const,
    notes: "Ward function confirmed; exact formal ward name/category pending confirmation.",
  },
  contentReviewMeta: {
    lastContentAudit: "2026-12-01",
    reviewOwner: "Hospital Administration",
  },
};

// ============================================================================
// Centralized Communication Routing Constants (Direct single source of truth)
// ============================================================================
export const primaryPhone = hospitalConfig.contact.primary.formatted; // "+91 93419 00715"
export const primaryPhoneHref = hospitalConfig.contact.primary.href; // "tel:+919341900715"
export const emergencyPhone = hospitalConfig.contact.emergency.formatted; // "+91 93083 48606"
export const emergencyPhoneHref = hospitalConfig.contact.emergency.href; // "tel:+919308348606"
export const whatsappNumber = hospitalConfig.contact.whatsapp.value; // "9341900715"
export const whatsappHref = hospitalConfig.contact.whatsapp.link; // "https://wa.me/919341900715"
export const opdSchedule = hospitalConfig.opdSchedule;

