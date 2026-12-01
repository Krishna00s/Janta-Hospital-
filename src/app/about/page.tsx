import { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  MapPin,
  HeartPulse,
  Phone,
  Building2,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  BedDouble,
  Activity,
  Siren,
  Pill,
  Bone,
  HeartHandshake,
  Brain,
  Syringe,
  Compass,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ContactCTA } from "@/components/shared/ContactCTA";
import { Container } from "@/components/shared/Container";
import { BotanicalOrganicSweep } from "@/components/ui/BotanicalDecorations";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { BrandLogo } from "@/components/shared/BrandLogo";
import {
  hospitalConfig,
  primaryPhone,
  primaryPhoneHref,
  emergencyPhone,
  emergencyPhoneHref,
  whatsappHref,
} from "@/content/hospital";
import { allDoctors, departmentGroups } from "@/content/doctors";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { generateBreadcrumbJsonLd, generateAboutPageJsonLd } from "@/lib/schema";

const infraIconMap = {
  "heart-pulse": HeartPulse,
  "bed-double": BedDouble,
  activity: Activity,
  stethoscope: Stethoscope,
  siren: Siren,
  pill: Pill,
} as const;

export const metadata: Metadata = {
  title: {
    absolute: "About Janta Hospital | Multispeciality Healthcare in Lohardaga",
  },
  description:
    "Learn about Janta Hospital in Powergunj, Lohardaga — a multispeciality hospital providing 24/7 emergency care, ICU facilities, inpatient wards, general physician OPD, surgical services, and an on-site pharmacy.",
  alternates: {
    canonical: getCanonicalUrl("/about"),
  },
  openGraph: {
    title: "About Janta Hospital | Multispeciality Healthcare in Lohardaga",
    description:
      "Learn about Janta Hospital in Powergunj, Lohardaga — a multispeciality hospital providing 24/7 emergency care, ICU facilities, inpatient wards, general physician OPD, surgical services, and an on-site pharmacy.",
    url: getCanonicalUrl("/about"),
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.defaultOgImage.url,
        width: siteConfig.defaultOgImage.width,
        height: siteConfig.defaultOgImage.height,
        alt: siteConfig.defaultOgImage.alt,
        type: siteConfig.defaultOgImage.type,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Janta Hospital | Multispeciality Healthcare in Lohardaga",
    description:
      "Learn about Janta Hospital in Powergunj, Lohardaga — a multispeciality hospital providing 24/7 emergency care, ICU facilities, inpatient wards, general physician OPD, surgical services, and an on-site pharmacy.",
    images: [siteConfig.defaultOgImage.url],
  },
};

const clinicalCapabilities = [
  {
    id: "general-medicine",
    title: "General Medicine",
    availability: "24/7 Physician Coverage • Daily OPD",
    description:
      "Primary consultations for acute fevers, blood pressure, diabetes monitoring, respiratory concerns, and routine medical stabilization.",
    href: "/services/general-medicine",
    ctaLabel: "General Medicine & OPD",
    icon: Stethoscope,
  },
  {
    id: "general-surgery",
    title: "General & Laparoscopic Surgery",
    availability: "3 On-call Surgeons",
    description:
      "Visiting surgical consultations for hernia, appendicitis, hydrocele, cysts, abscess care, and minimally invasive surgical assessment.",
    href: "/services/general-surgery",
    ctaLabel: "General & Laparoscopic Surgery",
    icon: Activity,
  },
  {
    id: "orthopaedics",
    title: "Orthopaedics & Bone Care",
    availability: "2 On-call Specialists",
    description:
      "Primary fracture splinting along with on-call specialist evaluations for bone trauma, arthritis, joint stiffness, and spine pain.",
    href: "/services/orthopaedic-surgery",
    ctaLabel: "Orthopaedic Surgery Care",
    icon: Bone,
  },
  {
    id: "obstetrics-gynaecology",
    title: "Obstetrics & Gynaecology",
    availability: "On-call Specialist",
    description:
      "Clinical outpatient consultations and women's healthcare guidance with on-call specialist Dr. Swati Lal upon advance confirmation.",
    href: "/doctors/dr-swati-lal",
    ctaLabel: "Specialist Profile",
    icon: HeartHandshake,
  },
  {
    id: "neurosurgery",
    title: "Neurosurgery & Spine Care",
    availability: "On-call Specialist",
    description:
      "Initial head-injury triage alongside on-call specialist consultations for spine disorders, sciatica, and nerve compression.",
    href: "/services/neurosurgery",
    ctaLabel: "Neurosurgery & Spine Care",
    icon: Brain,
  },
  {
    id: "anaesthesia",
    title: "Anaesthesia",
    availability: "On-call Specialist",
    description:
      "Pre-anaesthetic checkups (PAC), vital monitoring during procedures, and post-procedure comfort support with Dr. Ravi Ranjan.",
    href: "/doctors/dr-ravi-ranjan",
    ctaLabel: "Specialist Profile",
    icon: Syringe,
  },
] as const;

export default function AboutPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([{ name: "About", path: "/about" }]);
  const aboutJsonLd = generateAboutPageJsonLd();

  const totalDoctors = allDoctors.length;
  const totalDepartments = departmentGroups.length;
  const onCallSpecialistsCount = allDoctors.filter(
    (doc) => doc.category !== "General Physicians"
  ).length;

  const { infrastructure, externalDiagnostics, carePathway } = hospitalConfig;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          breadcrumbs={[{ label: "About" }]}
          eyebrow="ABOUT JANTA HOSPITAL"
          title="Multispeciality Care in"
          italicWord="Lohardaga"
          description="Multispeciality healthcare in Powergunj, Lohardaga bringing together general physicians, on-call specialists, 24/7 emergency care, surgical services, ICU facilities, and inpatient care."
          action={
            <>
              <a
                href={primaryPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A5C4F] text-white font-semibold text-xs sm:text-sm hover:bg-[#07463C] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C4F]"
              >
                <Phone className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Call Reception ({primaryPhone})</span>
              </a>
              <a
                href={emergencyPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A63F45] text-white font-semibold text-xs sm:text-sm hover:bg-[#8E3339] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63F45]"
              >
                <Phone className="w-4 h-4 text-white" aria-hidden="true" />
                <span>Emergency ({emergencyPhone})</span>
              </a>
            </>
          }
        />

        {/* ============================================================ */}
        {/* SECTION A: Hospital Introduction                             */}
        {/* ============================================================ */}
        <section className="relative py-10 sm:py-16 bg-white overflow-hidden">
          <BotanicalOrganicSweep className="opacity-20 sm:opacity-25" />
          <Container className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Authentic Hospital Exterior Photograph */}
              <ScrollReveal direction="card" delay={0} className="lg:col-span-6 order-2 lg:order-1">
                <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[#B7D8CA] hover:border-[#8DBDAA] shadow-2xs card-hover-lift transition-all bg-[#0D2420]">
                  <picture className="w-full h-auto">
                    <source
                      media="(min-width: 1024px)"
                      type="image/avif"
                      srcSet="/images/janta-hospital-exterior.avif"
                    />
                    <source
                      media="(min-width: 1024px)"
                      type="image/webp"
                      srcSet="/images/janta-hospital-exterior.webp"
                    />
                    <source
                      media="(max-width: 1023px)"
                      type="image/avif"
                      srcSet="/images/janta-hospital-exterior-mobile-sm.avif 480w, /images/janta-hospital-exterior-mobile.avif 800w"
                      sizes="(max-width: 640px) calc(100vw - 32px), 800px"
                    />
                    <source
                      media="(max-width: 1023px)"
                      type="image/webp"
                      srcSet="/images/janta-hospital-exterior-mobile-sm.webp 480w, /images/janta-hospital-exterior-mobile.webp 800w"
                      sizes="(max-width: 640px) calc(100vw - 32px), 800px"
                    />
                    <img
                      src="/images/janta-hospital-exterior-mobile.webp"
                      alt="Daytime exterior photograph of Janta Hospital building in Powergunj, Lohardaga"
                      width={800}
                      height={533}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover"
                    />
                  </picture>
                  <div className="p-4 sm:p-5 bg-white border-t border-[#D2E6DC] flex items-center gap-3.5">
                    <BrandLogo variant="symbol" width={40} height={40} className="w-10 h-10 shrink-0" />
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0A5C4F] uppercase tracking-wider mb-0.5">
                        <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Powergunj, Lohardaga</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-snug">
                        Located near Head Post Office, Main Road — Ground Floor Reception, ICU, Inpatient Wards &amp; 24/7 Pharmacy.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Editorial Institutional Narrative */}
              <ScrollReveal direction="card" delay={100} className="lg:col-span-6 space-y-4 sm:space-y-5 order-1 lg:order-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                    OUR INSTITUTIONAL PROFILE
                  </span>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug py-0.5">
                    <span>Multispeciality Healthcare for </span>
                    <span className="font-serif italic font-normal text-[#0A5C4F]">
                      Lohardaga &amp; Beyond.
                    </span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed">
                  {hospitalConfig.positioningStatement} Under the administrative direction of{" "}
                  <Link
                    href="/leadership/jiyaul-ansari"
                    className="font-medium text-[#0A5C4F] hover:underline"
                  >
                    Hospital Director Jiyaul Ansari
                  </Link>{" "}
                  and clinical guidance of{" "}
                  <Link
                    href="/doctors/dr-parwej-alam"
                    className="font-medium text-[#0A5C4F] hover:underline"
                  >
                    Consulting Physician Dr. Parwej Alam
                  </Link>
                  , the hospital serves Lohardaga and neighbouring rural communities with ethical, coordinated patient care.
                </p>

                {/* Highlight Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-[#2E4540]">
                  {[
                    "24/7 Emergency Care & Triage",
                    "General Physician OPD Consultations",
                    "Visiting Specialist Doctors (On-call)",
                    "Surgical Consultation Services",
                    "ICU & General Inpatient Facilities",
                    "On-Site 24/7 Hospital Pharmacy",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F4FAF7] border border-[#DCECE4]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0A5C4F] shrink-0" aria-hidden="true" />
                      <span className="font-medium text-[#122421]">{item}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION B: Hospital at a Glance (Dynamic Verified Metrics)   */}
        {/* ============================================================ */}
        <section className="py-8 sm:py-10 bg-[#0A5C4F] text-white border-y border-[#0E6E5F]">
          <Container>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#084F43] border border-[#167868] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#A9DCCB] font-semibold uppercase tracking-wider mb-1">
                  <Users className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clinical Team</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {totalDoctors} Doctors
                </div>
                <p className="text-xs text-[#E0F3EC] mt-0.5">
                  Resident physicians &amp; specialists
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#084F43] border border-[#167868] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#A9DCCB] font-semibold uppercase tracking-wider mb-1">
                  <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Specialties</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {totalDepartments} Departments
                </div>
                <p className="text-xs text-[#E0F3EC] mt-0.5">
                  Medicine, surgical &amp; critical care
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#084F43] border border-[#167868] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#A9DCCB] font-semibold uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Specialist Panel</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  {onCallSpecialistsCount} On-Call
                </div>
                <p className="text-xs text-[#E0F3EC] mt-0.5">
                  Attending upon clinical confirmation
                </p>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#084F43] border border-[#167868] text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-xs text-[#FFCBD2] font-semibold uppercase tracking-wider mb-1">
                  <Siren className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Urgent Response</span>
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-white">
                  24/7 Emergency
                </div>
                <p className="text-xs text-[#E0F3EC] mt-0.5">
                  Round-the-clock duty doctor triage
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION C: Multispeciality Clinical Capabilities             */}
        {/* ============================================================ */}
        <section className="py-10 sm:py-16 bg-[#F8FAF9] border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                CLINICAL SPECIALTIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug py-0.5">
                <span>Multispeciality Clinical </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Capabilities.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#2E4540] mt-2 leading-relaxed font-normal">
                General physicians provide round-the-clock hospital coverage alongside scheduled OPD hours, while visiting specialists consult on an on-call basis upon clinical confirmation.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
              {clinicalCapabilities.map((cap, idx) => {
                const Icon = cap.icon;
                return (
                  <ScrollReveal key={cap.id} direction="card" delay={idx * 40}>
                    <article className="group relative rounded-2xl p-5 bg-white border border-[#B7D8CA] hover:border-[#0A5C4F] shadow-2xs space-y-3 card-hover-lift transition-all">
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-10 h-10 rounded-xl bg-[#E8F5F1] text-[#0A5C4F] border border-[#B7D8CA] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F4FAF7] text-[#2E4540] text-[11px] font-medium border border-[#DCECE4]">
                          {cap.availability}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug">
                          <Link
                            href={cap.href}
                            className="hover:underline after:absolute after:inset-0 after:z-[15]"
                          >
                            {cap.title}
                          </Link>
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed mt-1.5">
                          {cap.description}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#EBF2EE] flex items-center justify-between text-xs font-semibold text-[#0A5C4F]">
                        <span>{cap.ctaLabel}</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION D: Hospital Infrastructure                           */}
        {/* ============================================================ */}
        <section id="infrastructure" className="scroll-mt-24 py-10 sm:py-16 bg-white border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                HOSPITAL INFRASTRUCTURE
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug py-0.5">
                <span>Confirmed Patient Care &amp; </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Facility Spaces.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#2E4540] mt-2 leading-relaxed font-normal">
                Dedicated clinical spaces supporting critical care, inpatient ward admissions, supervised post-operative recovery, outpatient clinics, emergency stabilization, and 24/7 medicines.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {infrastructure.map((fac, idx) => {
                const Icon = infraIconMap[fac.iconKey];
                const isUrgent = fac.id === "icu" || fac.id === "emergency-care";

                return (
                  <ScrollReveal key={fac.id} direction="card" delay={idx * 50}>
                    <article className="group relative rounded-2xl border border-[#B7D8CA] hover:border-[#0A5C4F] bg-[#FAFCFA] overflow-hidden shadow-2xs card-hover-lift transition-all">
                      {fac.imageSrc ? (
                        <div className="relative h-44 w-full bg-[#0D2420] border-b border-[#D2E6DC] overflow-hidden">
                          <img
                            src={fac.imageSrc}
                            alt={fac.imageAlt || fac.name}
                            width={800}
                            height={533}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-500 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
                          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[#0A5C4F] text-[11px] font-semibold border border-[#B7D8CA]">
                            Authentic Facility Photo
                          </span>
                        </div>
                      ) : (
                        <div
                          className={`h-44 w-full border-b border-[#D2E6DC] p-5 flex flex-col justify-between ${
                            isUrgent
                              ? "bg-linear-to-br from-[#FBF3F4] to-[#F4FAF7]"
                              : "bg-linear-to-br from-[#EDF7F3] to-white"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                                isUrgent
                                  ? "bg-[#F9EDEE] text-[#A63F45] border-[#ECCDD0]"
                                  : "bg-white text-[#0A5C4F] border-[#B7D8CA]"
                              }`}
                            >
                              {fac.category}
                            </span>
                            <span className="text-[11px] font-medium text-[#475B57]">
                              On-Site Facility
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <div
                              className={`w-12 h-12 rounded-2xl flex items-center justify-center border shadow-2xs ${
                                isUrgent
                                  ? "bg-white text-[#A63F45] border-[#ECCDD0]"
                                  : "bg-white text-[#0A5C4F] border-[#B7D8CA]"
                              }`}
                            >
                              <Icon className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <span className="text-xs text-[#2E4540] font-medium">
                              {fac.hindiLabel}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="p-5 space-y-2.5 bg-white">
                        <h3 className="font-semibold text-base sm:text-lg text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug">
                          <Link
                            href={fac.serviceHref}
                            className="hover:underline after:absolute after:inset-0 after:z-[15]"
                          >
                            {fac.name}
                          </Link>
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed">
                          {fac.patientDescription}
                        </p>
                        {"pendingNote" in fac && fac.pendingNote && (
                          <p className="text-[11px] text-[#526661] italic">
                            Note: {fac.pendingNote}
                          </p>
                        )}
                        <div className="pt-2.5 border-t border-[#EBF2EE] flex items-center justify-between text-xs font-semibold text-[#0A5C4F]">
                          <span className="truncate">{fac.availability}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION E: Patient Care Journey                              */}
        {/* ============================================================ */}
        <section className="py-10 sm:py-16 bg-[#F4FAF7] border-b border-[#D2E6DC]">
          <Container>
            <ScrollReveal direction="heading" className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                CARE PATHWAY OVERVIEW
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug">
                <span>How Patients Access </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Care at Janta Hospital.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#2E4540] mt-2 leading-relaxed">
                A general overview of how care is coordinated depending on clinical urgency and doctor evaluation — यह उपचार का एक सामान्य मार्गदर्शन क्रम है।
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
              {carePathway.map((item) => (
                <div
                  key={item.step}
                  className="p-4 sm:p-5 rounded-2xl bg-white border border-[#B7D8CA] shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-7 h-7 rounded-full bg-[#0A5C4F] text-white text-xs font-bold flex items-center justify-center">
                      0{item.step}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#75BCA5] hidden lg:block" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-[#122421]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#2E4540] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION F: Clinical Support & Accessibility                  */}
        {/* ============================================================ */}
        <section className="py-10 sm:py-14 bg-white border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                SUPPORT &amp; DIAGNOSTIC ACCESS
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug">
                Clinical Support &amp; Accessibility
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
              <div className="p-5 rounded-2xl bg-[#FAFCFA] border border-[#C5E1D5] space-y-2">
                <div className="flex items-center gap-2 text-[#0A5C4F] font-semibold text-sm">
                  <Pill className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>On-Site Medicine Dispensary</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed">
                  Open 24/7 on the ground floor front porch for prescription medicines, emergency injections, and sterile dressing materials.
                </p>
                <Link href="/services/pharmacy" className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C4F] hover:underline">
                  <span>View Pharmacy Details</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAFCFA] border border-[#C5E1D5] space-y-2">
                <div className="flex items-center gap-2 text-[#0A5C4F] font-semibold text-sm">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>General OPD &amp; Reception Help</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed">
                  General OPD operates Monday–Saturday from 10:00 AM to 6:00 PM (closed Sundays). Reception assists with tokens and specialist schedules at{" "}
                  <a href={primaryPhoneHref} className="font-semibold text-[#0A5C4F] hover:underline">
                    {primaryPhone}
                  </a>
                  .
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F4FAF7] border border-[#B7D8CA] space-y-2">
                <div className="flex items-center gap-2 text-[#0A5C4F] font-semibold text-sm">
                  <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{externalDiagnostics.name}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed">
                  {externalDiagnostics.description}{" "}
                  <span className="font-medium text-[#122421]">
                    (External facility, not an in-house hospital unit.)
                  </span>
                </p>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION G: Leadership & Verified Institutional Information   */}
        {/* ============================================================ */}
        <section className="py-10 sm:py-16 bg-white">
          <Container>
            <div className="max-w-3xl mx-auto">
              <ScrollReveal direction="heading" className="text-center mb-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                  LEADERSHIP &amp; HOSPITAL DETAILS
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug py-0.5">
                  <span>Essential Hospital </span>
                  <span className="font-serif italic font-normal text-[#0A5C4F]">
                    Information.
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#2E4540] font-normal mt-2">
                  Verified institutional leadership, clinical oversight, and direct contact details for patients and families — प्रमाणित जानकारी व संपर्क सूत्र
                </p>
              </ScrollReveal>

              <ScrollReveal direction="card" delay={60}>
                <div className="rounded-2xl border border-[#B7D8CA] overflow-hidden shadow-2xs divide-y divide-[#EBF2EE]">
                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FCFDFD]">
                    <span className="text-xs font-medium uppercase text-[#3B524E] tracking-wider">
                      Hospital Name
                    </span>
                    <div className="flex items-center gap-2.5">
                      <BrandLogo variant="symbol" width={36} height={36} className="w-8 h-8 sm:w-9 sm:h-9" />
                      <span className="text-sm font-semibold text-[#122421]">
                        {hospitalConfig.name.value} / जनता हॉस्पिटल
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                    <span className="text-xs font-medium uppercase text-[#3B524E] tracking-wider">
                      Hospital Director
                    </span>
                    <span className="text-xs sm:text-sm text-[#122421] font-normal">
                      <Link
                        href="/leadership/jiyaul-ansari"
                        className="font-semibold text-[#0A5C4F] hover:underline"
                      >
                        Jiyaul Ansari
                      </Link>{" "}
                      (Executive Administration)
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FCFDFD]">
                    <span className="text-xs font-medium uppercase text-[#3B524E] tracking-wider">
                      Consulting Physician
                    </span>
                    <span className="text-xs sm:text-sm text-[#122421] font-normal">
                      <Link
                        href="/doctors/dr-parwej-alam"
                        className="font-semibold text-[#0A5C4F] hover:underline"
                      >
                        Dr. Parwej Alam
                      </Link>{" "}
                      (Clinical Outpatient Care)
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                    <span className="text-xs font-medium uppercase text-[#3B524E] tracking-wider">
                      Confirmed Facilities
                    </span>
                    <span className="text-xs sm:text-sm text-[#122421] font-normal text-left sm:text-right">
                      24/7 Emergency • Physical ICU • General Inpatient Ward • Post-op Recovery &amp; Observation • 24/7 Pharmacy
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FCFDFD]">
                    <span className="text-xs font-medium uppercase text-[#3B524E] tracking-wider">
                      Official Address
                    </span>
                    <span className="text-xs sm:text-sm text-[#122421] font-normal text-left sm:text-right">
                      {hospitalConfig.location.fullAddress}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#F9EDEE]/50 border-l-4 border-l-[#A63F45]">
                    <span className="text-xs sm:text-sm font-medium uppercase text-[#A63F45] tracking-wider">
                      Emergency Care (24/7)
                    </span>
                    <div className="flex flex-col sm:items-end gap-1">
                      <span className="text-xs sm:text-sm font-semibold text-[#A63F45] inline-flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#A63F45]" />
                        Active 24/7 • On-Duty Resident Doctors (24 घंटे उपलब्ध)
                      </span>
                      <a
                        href={emergencyPhoneHref}
                        className="text-xs sm:text-sm font-mono font-semibold text-[#A63F45] hover:underline inline-flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#A63F45]" aria-hidden="true" />
                        <span>Helpline: {emergencyPhone}</span>
                      </a>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white">
                    <span className="text-xs sm:text-sm font-medium uppercase text-[#3B524E] tracking-wider">
                      OPD Consultation Hours
                    </span>
                    <span className="text-xs sm:text-sm text-[#122421] font-normal">
                      Monday to Saturday: 10:00 AM – 6:00 PM (Sunday Closed) • 24/7 Emergency Care
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#FCFDFD]">
                    <div>
                      <span className="text-xs sm:text-sm font-medium uppercase text-[#3B524E] tracking-wider block">
                        Main Telephone &amp; WhatsApp
                      </span>
                      <span className="text-xs text-[#526661] font-normal">
                        Reception, Admissions &amp; OPD
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={primaryPhoneHref}
                        className="text-sm sm:text-base font-mono font-semibold text-[#0A5C4F] hover:underline inline-flex items-center gap-1.5"
                      >
                        <Phone className="w-4 h-4 text-[#0A5C4F]" aria-hidden="true" />
                        <span>{primaryPhone}</span>
                      </a>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#0A5C4F] underline"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                {/* Internal Navigation Links */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-[#0A5C4F] hover:underline"
                  >
                    <span>Explore Hospital Services</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <Link
                    href="/services/critical-care"
                    className="inline-flex items-center gap-1.5 text-[#0A5C4F] hover:underline"
                  >
                    <span>ICU &amp; Critical Care</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <Link
                    href="/services/inpatient-care"
                    className="inline-flex items-center gap-1.5 text-[#0A5C4F] hover:underline"
                  >
                    <span>Inpatient &amp; Recovery Care</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <Link
                    href="/doctors"
                    className="inline-flex items-center gap-1.5 text-[#0A5C4F] hover:underline"
                  >
                    <span>Meet Our Clinical Team</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <Link
                    href="/leadership/jiyaul-ansari"
                    className="inline-flex items-center gap-1.5 text-[#0A5C4F] hover:underline"
                  >
                    <span>Hospital Director Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section H: Pre-Footer Contact & Patient Assistance CTA */}
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}
