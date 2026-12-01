/**
 * Services Data Architecture — Janta Hospital, Lohardaga
 *
 * Truth-in-Advertising Rules:
 * - Only services verified via physical building signage, on-site photography,
 *   or hospital administration confirmation are marked as 'verified'.
 * - Surgical and specialist categories were submitted by the hospital representative;
 *   exact capabilities, theatre equipment, and procedure schedules are marked
 *   as 'pending_confirmation' until formally ratified by hospital management.
 * - Do not invent diagnostic equipment (e.g. MRI, CT) or intensive care units.
 * - Do not claim guaranteed emergency operations onsite.
 */

export type ServiceCategory =
  | "Emergency"
  | "Critical Care"
  | "Inpatient Care"
  | "Surgical Services"
  | "Outpatient"
  | "Pharmacy"
  | "Clinical Support";

export interface HospitalService {
  id: string;
  name: string;
  hindiName?: string;
  shortDescription: string;
  fullDescription: string;
  category: ServiceCategory;
  badge: string;
  iconName: string;
  availability: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  keyFeatures: string[];
  actionLabel: string;
  actionHref: string;
  isEmergency: boolean;
  isSurgical?: boolean;
  status: "verified" | "pending_confirmation";
  verificationSource: string;
}

export const servicesData: HospitalService[] = [
  // 1. Emergency Treatment
  {
    id: "emergency-care",
    name: "24/7 Emergency Care",
    hindiName: "24/7 Emergency Medical Care",
    shortDescription:
      "Round-the-clock primary trauma care, rapid stabilization, medical oxygen, emergency injections, and duty doctor response in Lohardaga.",
    fullDescription:
      "Janta Hospital provides 24-hour emergency medical care in Powergunj, Lohardaga. Our resident duty doctors and nursing staff provide immediate clinical assessment, oxygen therapy, emergency injections, IV fluids, and primary stabilization — अस्पताल में 24 घंटे ड्यूटी डॉक्टर, ऑक्सीजन और जीवनरक्षक दवाओं की त्वरित प्राथमिक व्यवस्था उपलब्ध है।",
    category: "Emergency",
    badge: "24/7 Emergency",
    iconName: "activity",
    availability: "Available 24/7 • 365 Days",
    image: {
      src: "/images/gallery-entrance.webp",
      alt: "24-hour ground-floor emergency ramp and reception entrance at Janta Hospital Powergunj, Lohardaga",
      width: 1200,
      height: 800,
    },
    keyFeatures: [
      "Immediate triage and vital sign stabilization upon hospital arrival",
      "Dedicated medical oxygen support and clinical nebulization setup",
      "Emergency injections, IV fluids, and essential life-saving medications",
      "24-hour on-duty resident physician and medical staff presence",
    ],
    actionLabel: "Emergency Call",
    actionHref: "tel:+919308348606",
    isEmergency: true,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "24-Hour medical emergency service confirmed by hospital administration on premises",
  },

  // 2. General Surgery
  {
    id: "general-surgery",
    name: "General Surgery",
    hindiName: "General Surgery Consultation",
    shortDescription:
      "On-call specialist surgical consultations for hernia, appendicitis, hydrocele, sebaceous cysts, abscess drainage, and minor surgical care.",
    fullDescription:
      "Consultant general surgeons (Dr. Sushil Singh, Dr. Chandan Kumar, Dr. Shalini Ekka) are available on-call for clinical evaluation and surgical opinions. Minor procedures like wound suturing and abscess drainage are performed on-site — अनुभवी ऑन-कॉल सर्जनों द्वारा हर्निया, अपेंडिक्स, सिस्ट व फोड़ा समस्याओं में क्लिनिकल परामर्श दिया जाता है।",
    category: "Surgical Services",
    badge: "3 On-call Surgeons",
    iconName: "stethoscope",
    availability: "On-call Specialists • Upon Case Confirmation",
    image: {
      src: "/images/services/service-general-surgery.webp",
      alt: "Representative surgical theater and sterile procedure equipment for General Surgery",
      width: 800,
      height: 533,
    },
    keyFeatures: [
      "Specialist clinical consultations by experienced on-call general surgeons",
      "Evaluation and management planning for Hernia, Hydrocele, and Cysts",
      "Minor outpatient procedures: sterile suturing, abscess incision & drainage",
      "Structured tertiary referral guidance for major or critical surgical cases",
    ],
    actionLabel: "Check Availability",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: true,
    status: "pending_confirmation",
    verificationSource:
      "Specialty submitted by hospital representative; individual procedure scheduling pending management confirmation",
  },

  // 3. Orthopaedic Surgery
  {
    id: "orthopaedic-surgery",
    name: "Orthopaedic Surgery",
    hindiName: "Orthopaedic & Bone Care Consultation",
    shortDescription:
      "Primary splinting and fracture stabilization, plus on-call specialist consultations for bone injuries, joint pain, and osteoarthritis.",
    fullDescription:
      "Immediate trauma care for accidental falls and road collisions with protective splinting and plaster stabilization, along with on-call orthopaedic specialist consultations (Dr. Ashish Pal, Dr. Mujtaba Ahmad) for chronic joint and bone disorders — फ्रैक्चर व मोच में तुरंत प्राथमिक प्लास्टर/स्प्लिंट और ऑन-कॉल ऑर्थोपेडिक विशेषज्ञों द्वारा सलाह उपलब्ध है।",
    category: "Surgical Services",
    badge: "2 On-call Specialists",
    iconName: "shield-check",
    availability: "On-call Specialists • 24/7 Primary Splinting",
    image: {
      src: "/images/services/service-orthopaedic.webp",
      alt: "Representative orthopaedic bone and joint clinical examination",
      width: 800,
      height: 533,
    },
    keyFeatures: [
      "Immediate emergency splinting and plaster stabilization for acute fractures",
      "Clinical evaluation of knee osteoarthritis, back pain, and joint stiffness",
      "Medication management and lifestyle guidance for bone health and osteoporosis",
      "Emergency triage and tertiary referral coordination for severe trauma cases",
    ],
    actionLabel: "Check Availability",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: true,
    status: "pending_confirmation",
    verificationSource:
      "Specialty submitted by hospital representative; specific surgical procedures pending management confirmation",
  },

  // 4. Laparoscopic Surgery
  {
    id: "laparoscopic-surgery",
    name: "Laparoscopic Surgery",
    hindiName: "Laparoscopic Surgery Consultation",
    shortDescription:
      "Minimally invasive keyhole surgical consultations for gallbladder stones, hernia, and appendix, offering faster post-operative recovery.",
    fullDescription:
      "Visiting consultant surgeons provide pre-operative clinical workups, ultrasound report reviews, and surgical feasibility advice for minimally invasive laparoscopic procedures — दूरबीन विधि द्वारा कम चीरा व कम दर्द में गॉलब्लैडर स्टोन, अपेंडिक्स व हर्निया के लिए सर्जन परामर्श।",
    category: "Surgical Services",
    badge: "Minimally Invasive",
    iconName: "stethoscope",
    availability: "On-call Panel • Pre-scheduled via Reception",
    image: {
      src: "/images/services/service-laparoscopic.webp",
      alt: "Representative laparoscopic and minimally invasive surgical equipment",
      width: 800,
      height: 533,
    },
    keyFeatures: [
      "Keyhole surgical evaluations for Gallbladder Stones and Appendicitis",
      "Expert surgical opinions on open versus laparoscopic hernia repair",
      "Pre-operative clinical fitness checks and ultrasound report assessments",
      "Clear guidance on post-procedure recovery timelines and wound precautions",
    ],
    actionLabel: "Check Availability",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: true,
    status: "pending_confirmation",
    verificationSource:
      "Specialty submitted by hospital representative; laparoscopic theatre schedules pending management confirmation",
  },

  // 5. Neurosurgery
  {
    id: "neurosurgery",
    name: "Neurosurgery & Spine",
    hindiName: "Neurosurgery & Spine Consultation",
    shortDescription:
      "Primary vital stabilization for head trauma, and on-call neurosurgical consultations for sciatica, nerve pain, and spinal disc disorders.",
    fullDescription:
      "Rapid primary neurological stabilization (GCS triage, oxygen, anti-edema support) for head injuries, combined with on-call specialist consultations by Neurosurgeon Dr. Deepak Kumar for chronic nerve and spine conditions — हेड इंजरी का तुरंत प्राथमिक स्थिरीकरण और डॉ. दीपक कुमार द्वारा नसों व स्पाइन का परामर्श।",
    category: "Surgical Services",
    badge: "Consultant Neurosurgeon",
    iconName: "stethoscope",
    availability: "On-call Specialist • 24/7 Primary Head Injury Triage",
    image: {
      src: "/images/services/service-neurosurgery.webp",
      alt: "Representative neurosurgical and neurological assessment setup",
      width: 800,
      height: 533,
    },
    keyFeatures: [
      "Immediate GCS scoring, pupil checks, and primary head injury triage",
      "Vital life-support measures: oxygen therapy, anti-edema IV medications",
      "Consultant neurosurgical evaluations for sciatica and spinal disc disorders",
      "Rapid tertiary transfer coordination to Ranchi for emergency surgical cases",
    ],
    actionLabel: "Check Availability",
    actionHref: "tel:+919341900715",
    isEmergency: true,
    isSurgical: true,
    status: "pending_confirmation",
    verificationSource:
      "Specialty submitted by hospital representative; neurosurgery theatre access pending management confirmation",
  },

  // 6. Hospital Pharmacy
  {
    id: "pharmacy",
    name: "24/7 Hospital Pharmacy",
    hindiName: "24/7 Hospital Pharmacy & Dispensary",
    shortDescription:
      "On-site round-the-clock medicine counter providing essential prescribed drugs, emergency injections, and wound dressing supplies.",
    fullDescription:
      "Conveniently situated in the front veranda on the ground floor, our hospital dispensary operates 24 hours a day, 7 days a week, stocking genuine medicines, emergency injections, IV fluids, and first-aid supplies — अस्पताल के ग्राउंड फ्लोर पर 24 घंटे दवा काउंटर खुला रहता है ताकि सभी जरूरी दवाएँ तुरंत मिल सकें।",
    category: "Pharmacy",
    badge: "24/7 Onsite",
    iconName: "pill",
    availability: "Open 24 Hours • 7 Days a Week",
    image: {
      src: "/images/gallery-pharmacy.webp",
      alt: "24-Hour medicine dispensary counter at Janta Hospital Lohardaga",
      width: 1200,
      height: 800,
    },
    keyFeatures: [
      "Essential prescription medicines, antibiotics, and analgesics",
      "Emergency injections, Tetanus Toxoid (TT), and IV fluid formulations",
      "Sterile gauze, bandages, antiseptic Betadine, and wound dressing kits",
      "Round-the-clock telephone inquiry support via hospital reception desk",
    ],
    actionLabel: "Contact Pharmacy",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "24-Hour pharmacy physically verified and confirmed by hospital administration on premises",
  },

  // 7. ICU & Critical Care
  {
    id: "critical-care",
    name: "ICU & Critical Care",
    hindiName: "आईसीयू एवं क्रिटिकल केयर",
    shortDescription:
      "Physical ICU facility supporting supervised critical care, continuous patient monitoring, and coordination with 24/7 emergency triage.",
    fullDescription:
      "Janta Hospital maintains an on-site physical Intensive Care Unit (ICU) supporting close monitoring and acute stabilization in coordination with resident duty doctors and on-call specialists.",
    category: "Critical Care",
    badge: "Physical ICU Facility",
    iconName: "heart-pulse",
    availability: "ICU Supervision • Confirm Availability via Helpline",
    keyFeatures: [
      "On-site physical Intensive Care Unit (ICU) facility",
      "Continuous patient monitoring and close clinical supervision",
      "Integrated with 24/7 emergency triage and on-call specialists",
      "Admission subject to clinical assessment and active capacity",
    ],
    actionLabel: "Emergency Helpline",
    actionHref: "tel:+919308348606",
    isEmergency: false,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "Physical ICU facility confirmed by hospital representative",
  },

  // 8. General Inpatient Ward
  {
    id: "inpatient-care",
    name: "General Inpatient Ward",
    hindiName: "जनरल इनपेशेंट वार्ड",
    shortDescription:
      "General patient ward facilities supporting admitted patients requiring ongoing medical treatment, clinical observation, and recovery.",
    fullDescription:
      "Our General Inpatient Ward provides supervised care for medical and post-procedural patients requiring hospital admission, scheduled medication, and daily physician review.",
    category: "Inpatient Care",
    badge: "Inpatient Admission",
    iconName: "bed-double",
    availability: "Admitted Medical & Recovery Care",
    keyFeatures: [
      "General patient ward supporting admitted medical treatment",
      "Scheduled IV medications, vitals tracking, and supervision",
      "Coordinated care with general physicians and specialists",
      "Direct support from on-site 24/7 hospital pharmacy",
    ],
    actionLabel: "Enquire Admission",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "General inpatient ward confirmed by hospital representative",
  },

  // 9. Post-operative Recovery & Observation
  {
    id: "post-op-recovery",
    name: "Post-operative Recovery & Observation",
    hindiName: "ऑपरेशन उपरांत रिकवरी एवं निगरानी",
    shortDescription:
      "Hospital ward used for structured monitoring and supervised recovery following surgical procedures or significant clinical interventions.",
    fullDescription:
      "Patients recovering after surgical interventions or acute procedures are monitored in a supervised recovery and observation area in coordination with the clinical team.",
    category: "Inpatient Care",
    badge: "Post-Op Observation",
    iconName: "activity",
    availability: "Supervised Post-Intervention Monitoring",
    keyFeatures: [
      "Post-operative recovery and vitals observation support",
      "Coordination between surgeons, anaesthesia, and duty doctors",
      "Sterile wound care, dressing follow-up, and pain management",
      "Formal ward designation pending confirmation by management",
    ],
    actionLabel: "Call Reception",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: false,
    status: "pending_confirmation",
    verificationSource:
      "Post-operative recovery ward capability confirmed; formal ward designation pending confirmation",
  },

  // 10. General Medicine & Daily OPD
  {
    id: "general-medicine",
    name: "General Medicine & Daily OPD",
    hindiName: "जनरल मेडिसिन एवं ओपीडी परामर्श",
    shortDescription:
      "Daily outpatient physician consultations for fever, respiratory illness, blood pressure, diabetes monitoring, and general healthcare.",
    fullDescription:
      "Outpatient consultations led by resident general physicians from Monday to Saturday (10:00 AM – 6:00 PM) with Ground Floor reception token coordination.",
    category: "Outpatient",
    badge: "Mon–Sat • 10 AM – 6 PM",
    iconName: "stethoscope",
    availability: "Monday–Saturday: 10:00 AM – 6:00 PM (Sunday Closed)",
    image: {
      src: "/images/gallery-entrance.webp",
      alt: "Ground-floor reception and clinical consultation corridor at Janta Hospital",
      width: 1200,
      height: 800,
    },
    keyFeatures: [
      "Consultations for fever, infections, respiratory & gastric concerns",
      "Blood pressure, diabetes monitoring, and chronic follow-ups",
      "Ground Floor registration tokens (Mon–Sat: 10 AM – 6 PM)",
      "Supported by 24/7 duty physicians and emergency triage",
    ],
    actionLabel: "Check OPD Timing",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "General OPD consultation schedule verified by hospital administration",
  },

  // 11. Dressing & Injection Care
  {
    id: "minor-procedures",
    name: "Dressing & Injection Care",
    hindiName: "ड्रेसिंग एवं इंजेक्शन कक्ष",
    shortDescription:
      "Antiseptic wound dressing, bandage changes, prescribed injections, and routine clinical support at the hospital.",
    fullDescription:
      "Clean, supervised wound dressing, suture care, and prescribed injection administration available on premises.",
    category: "Clinical Support",
    badge: "Clinical Support",
    iconName: "shield-check",
    availability: "Daily Clinical Support",
    image: {
      src: "/images/services/service-dressing-care.webp",
      alt: "Sterile dressing compresses and clinical wound care supplies",
      width: 1200,
      height: 800,
    },
    keyFeatures: [
      "Antiseptic wound cleaning and sterile gauze dressing",
      "Post-procedure dressing changes and bandage supervision",
      "Administration of doctor-prescribed injections",
      "Direct coordination with 24/7 pharmacy dressing kits",
    ],
    actionLabel: "Call Reception",
    actionHref: "tel:+919341900715",
    isEmergency: false,
    isSurgical: false,
    status: "verified",
    verificationSource:
      "Confirmed outpatient clinical dressing and injection care",
  },
];

export const emergencyServices = servicesData.filter((s) => s.isEmergency);
export const criticalCareServices = servicesData.filter(
  (s) => s.category === "Critical Care"
);
export const inpatientServices = servicesData.filter(
  (s) => s.category === "Inpatient Care"
);
export const surgicalServices = servicesData.filter((s) => s.isSurgical);
export const generalServices = servicesData.filter(
  (s) =>
    s.category === "Outpatient" ||
    s.category === "Pharmacy" ||
    s.category === "Clinical Support"
);

export const servicesSectionConfig = {
  eyebrow: "OUR MEDICAL & SURGICAL SERVICES",
  title: "Comprehensive Healthcare in Lohardaga",
  subtitle:
    "Janta Hospital provides 24-hour emergency care, outpatient clinical consultations, an on-site 24/7 pharmacy, and visiting specialist surgical opinions across Lohardaga — 24 घंटे आपातकालीन सेवा, विशेषज्ञ परामर्श और अस्पताल फार्मेसी सुविधा।",
  emergencyNotice: {
    highlight: "24/7 Emergency Care",
    description:
      "Duty doctors and trained nursing staff are available round the clock for acute medical conditions, acute fevers, sudden injuries, and emergency stabilization.",
  },
  generalOpdNotice: {
    highlight: "Daily General OPD",
    description:
      "Consult experienced resident physicians daily for fevers, respiratory infections, blood pressure, diabetes, and routine preventative health evaluations.",
  },
  surgicalNotice: {
    highlight: "On-Call Surgical Specialists",
    description:
      "Specialist general surgeons, orthopaedic surgeons, and neurosurgeons visit on-call. Please confirm schedules and doctor availability with reception.",
  },
  receptionInquiry: {
    phoneFormatted: "+91 93419 00715",
    phoneValue: "+919341900715",
    helperText: "Contact hospital reception for doctor schedules and OPD inquiry",
  },
  services: servicesData,
};
