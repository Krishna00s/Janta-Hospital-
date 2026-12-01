import { Metadata } from "next";
import Link from "next/link";
import { Phone, Clock, AlertCircle, CheckCircle2, Stethoscope, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ContactCTA } from "@/components/shared/ContactCTA";
import { Container } from "@/components/shared/Container";
import { BotanicalSideClimber } from "@/components/ui/BotanicalDecorations";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { departmentGroups, type DepartmentGroup } from "@/content/doctors";
import { hospitalDirector } from "@/content/leadership";
import { LeadershipPortrait } from "@/components/leadership/LeadershipPortrait";
import {
  primaryPhone,
  primaryPhoneHref,
  emergencyPhone,
  emergencyPhoneHref,
} from "@/content/hospital";
import { DoctorCard } from "@/components/doctors/DoctorCard";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { generateBreadcrumbJsonLd, generateDoctorsJsonLd } from "@/lib/schema";

const ON_CALL_SPECIALTY_ORDER = [
  "general-surgery",
  "orthopaedics",
  "obstetrics-gynaecology",
  "neurosurgery",
  "anaesthesia",
] as const;

function ClinicalDepartmentSection({ group }: { group: DepartmentGroup }) {
  const isGeneralPhysicians = group.id === "general-physicians";
  const countLabel =
    group.doctors.length === 1
      ? isGeneralPhysicians
        ? "1 Resident Physician"
        : "On-call Specialist"
      : isGeneralPhysicians
      ? `${group.doctors.length} Resident Physicians`
      : `${group.doctors.length} On-call Specialists`;

  return (
    <div id={group.id} className="scroll-mt-24 pt-8 sm:pt-10 border-t border-[#DCECE4]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
        {/* Left Header Column: Department Heading, Availability Indicator & Description */}
        <ScrollReveal direction="heading" className="lg:col-span-4 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${
                isGeneralPhysicians
                  ? "bg-[#E8F5F1] text-[#0A5C4F] border-[#B7D8CA]"
                  : "bg-[#E6F4F1] text-[#00695C] border-[#9CD0C6]"
              }`}
            >
              {isGeneralPhysicians ? "24/7 Hospital Coverage" : "On-call Specialists"}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2E4540] text-[11px] font-medium border border-[#D2E6DC]">
              {countLabel}
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold text-[#122421] tracking-tight leading-snug">
            {group.titleHindi}
          </h3>

          <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed">
            {group.description}
          </p>

          {isGeneralPhysicians && (
            <div className="pt-1 flex items-start gap-2 text-xs text-[#475B57] leading-relaxed">
              <AlertCircle className="w-3.5 h-3.5 text-[#0A5C4F] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{group.disclaimer}</span>
            </div>
          )}
        </ScrollReveal>

        {/* Right Doctors Column: Natural-Height Horizontal Cards */}
        <div className="lg:col-span-8 space-y-4">
          {group.doctors.map((doc, docIdx) => (
            <ScrollReveal key={doc.id} direction="card" delay={docIdx * 60}>
              <DoctorCard
                doctor={doc}
                receptionPhone={primaryPhone}
                featured={doc.displayOrder === 1}
                variant="horizontal"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: {
    absolute: "Doctors & On-Call Specialists in Lohardaga | Janta Hospital",
  },
  description:
    "Consult experienced doctors and on-call specialists in Lohardaga at Janta Hospital. Resident general physicians for daily OPD with visiting specialists in general surgery, orthopaedics, obstetrics & gynaecology, neurosurgery, and anaesthesia.",
  alternates: {
    canonical: getCanonicalUrl("/doctors"),
  },
  openGraph: {
    title: "Doctors & On-Call Specialists in Lohardaga | Janta Hospital",
    description:
      "Consult experienced doctors and on-call specialists in Lohardaga at Janta Hospital. Resident general physicians for daily OPD with visiting specialists in general surgery, orthopaedics, obstetrics & gynaecology, neurosurgery, and anaesthesia.",
    url: getCanonicalUrl("/doctors"),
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
    title: "Doctors & On-Call Specialists in Lohardaga | Janta Hospital",
    description:
      "Consult experienced doctors and on-call specialists in Lohardaga at Janta Hospital. Resident general physicians for daily OPD with visiting specialists in general surgery, orthopaedics, obstetrics & gynaecology, neurosurgery, and anaesthesia.",
    images: [siteConfig.defaultOgImage.url],
  },
};

export default function DoctorsPage() {
  const phoneHref = primaryPhoneHref;
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([{ name: "Doctors", path: "/doctors" }]);
  const doctorsJsonLd = generateDoctorsJsonLd();

  const generalPhysiciansGroup = departmentGroups.find((g) => g.id === "general-physicians");
  const onCallGroups = ON_CALL_SPECIALTY_ORDER.map((id) =>
    departmentGroups.find((g) => g.id === id)
  ).filter((g): g is DepartmentGroup => Boolean(g));

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(doctorsJsonLd) }}
      />
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          breadcrumbs={[{ label: "Doctors" }]}
          eyebrow="OUR DOCTORS &amp; SPECIALISTS"
          title="Our Clinical"
          italicWord="Doctors"
          description="Experienced resident physicians providing 24-hour hospital medical coverage, supported by visiting specialist surgeons in Lohardaga. (Powergunj, Lohardaga में 24 घंटे फिजिशियन कवरेज और ऑन-कॉल विशेषज्ञ टीम।)"
          action={
            <a
              href={primaryPhoneHref}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A5C4F] text-white font-semibold text-xs sm:text-sm hover:bg-[#07463C] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C4F]"
            >
              <Phone className="w-4 h-4 text-white" aria-hidden="true" />
              <span>Check Doctor Availability ({primaryPhone})</span>
            </a>
          }
        />

        {/* Section A: Doctor Availability & Consultation Schedule Overview (Text-First, No Decorative Banners) */}
        <section className="relative py-8 sm:py-12 bg-white overflow-hidden border-b border-[#E5EFEA]">
          <BotanicalSideClimber side="left" className="opacity-20 sm:opacity-25" />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
              {/* Left Column (7 cols): Clinical Coverage Model */}
              <ScrollReveal direction="card" delay={0} className="lg:col-span-7 space-y-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                    DOCTOR AVAILABILITY
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug py-0.5">
                    <span>Doctor Availability &amp; </span>
                    <span className="font-serif italic font-normal text-[#0A5C4F]">
                      Consultation Schedule.
                    </span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed">
                  Janta Hospital Lohardaga provides continuous 24-hour duty doctor and emergency support alongside scheduled Monday–Saturday outpatient (OPD) clinics and an on-call specialist network — अस्पताल में 24 घंटे ड्यूटी डॉक्टर और नियमित OPD परामर्श उपलब्ध रहता है।
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8FAF9] border border-[#D2E6DC]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A5C4F] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs sm:text-sm leading-relaxed text-[#2E4540]">
                      <strong className="text-[#122421] font-semibold block mb-0.5">24/7 Physician Coverage</strong>
                      Resident duty medical officers are on-site round the clock for acute triage and care.
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F8FAF9] border border-[#D2E6DC]">
                    <CheckCircle2 className="w-4 h-4 text-[#0A5C4F] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="text-xs sm:text-sm leading-relaxed text-[#2E4540]">
                      <strong className="text-[#122421] font-semibold block mb-0.5">On-Call Specialists</strong>
                      Specialists in General Surgery, Orthopaedics, Obstetrics &amp; Gynaecology, Neurosurgery, and Anaesthesia attend upon confirmation.
                    </div>
                  </div>
                </div>

                <div className="pt-1">
                  <a
                    href={phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0A5C4F] text-white font-semibold text-xs sm:text-sm hover:bg-[#07463C] transition-colors shadow-xs"
                  >
                    <Phone className="w-4 h-4 text-emerald-200" aria-hidden="true" />
                    <span>Inquire Today&apos;s Doctor Availability ({primaryPhone})</span>
                  </a>
                </div>
              </ScrollReveal>

              {/* Right Column (5 cols): Team Summary & Confirmed OPD Timings */}
              <ScrollReveal direction="card" delay={80} className="lg:col-span-5 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#F4FAF7] border-2 border-[#96C7B4] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0A5C4F] flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Confirmed Timings</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F9EDEE] text-[#A63F45] text-[11px] font-bold border border-[#ECCDD0]">
                      Sunday: General OPD Closed
                    </span>
                  </div>

                  <div className="border-b border-[#D2E6DC] pb-2.5">
                    <div className="text-xl sm:text-2xl font-bold text-[#0A5C4F] tracking-tight">
                      10:00 AM – 6:00 PM
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-[#122421]">
                      Monday–Saturday • General OPD Consultation
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#A63F45]">
                      Emergency Care: Available 24/7
                    </span>
                    <a
                      href={emergencyPhoneHref}
                      className="font-mono font-semibold text-[#A63F45] hover:underline"
                    >
                      {emergencyPhone}
                    </a>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#B7D8CA] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#E8F5F1] text-[#0A5C4F] border border-[#B7D8CA] flex items-center justify-center shrink-0">
                    <Stethoscope className="w-5 h-5 text-[#0A5C4F]" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-sans font-semibold text-sm text-[#122421] block">
                      10 Clinical Doctors &amp; Specialists
                    </span>
                    <p className="text-xs text-[#2E4540] mt-0.5 leading-snug">
                      2 resident general physicians (24/7 coverage) + 8 on-call specialists across 5 clinical departments.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Section B: Medical Team & Leadership in Clinical Hierarchy */}
        <section className="py-10 sm:py-14 bg-[#FAFCFB]">
          <Container>
            <div className="space-y-8 sm:space-y-10">

              {/* 1. Executive & Administrative Direction */}
              <div id="leadership" className="scroll-mt-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                  <ScrollReveal direction="heading" className="lg:col-span-4 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-xs font-semibold uppercase tracking-wider border border-[#B7D8CA]">
                        Hospital Leadership
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2E4540] text-[11px] font-medium border border-[#D2E6DC]">
                        Administrative Direction
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-[#122421] tracking-tight leading-snug">
                      Executive &amp; Administrative Direction
                    </h3>

                    <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed">
                      Executive hospital leadership overseeing facility management, non-clinical administration, and patient reception coordination at Janta Hospital. (अस्पताल प्रशासन और कार्यकारी नेतृत्व)
                    </p>
                  </ScrollReveal>

                  <div className="lg:col-span-8">
                    <ScrollReveal direction="card" delay={0}>
                      <article className="group relative rounded-2xl p-4 sm:p-5 bg-linear-to-b from-white to-[#F7FCF9] border-2 border-[#96C7B4] hover:border-[#0A5C4F] shadow-xs card-hover-lift transition-all">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 items-center sm:items-start">
                          <div className="w-36 sm:w-40 shrink-0 mx-auto sm:mx-0">
                            <LeadershipPortrait leader={hospitalDirector} priority />
                          </div>

                          <div className="flex-1 min-w-0 w-full flex flex-col gap-3 text-center sm:text-left">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0A5C4F]">
                                  {hospitalDirector.badge}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#F4FAF7] text-[#2E4540] border border-[#D2E6DC] text-[11px] font-medium">
                                  Administrative Governance
                                </span>
                              </div>

                              <h4 className="text-lg sm:text-xl font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug pt-0.5">
                                <Link
                                  href={`/leadership/${hospitalDirector.slug}`}
                                  className="hover:underline after:absolute after:inset-0 after:z-[15]"
                                >
                                  {hospitalDirector.name}
                                </Link>
                              </h4>

                              <p className="text-xs sm:text-sm font-medium text-[#0A5C4F]">
                                {hospitalDirector.designation}
                              </p>
                            </div>

                            <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed">
                              {hospitalDirector.administrativeSummary}
                            </p>

                            <div className="pt-3 border-t border-[#E6F0EB] flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                              <a
                                href={primaryPhoneHref}
                                className="relative z-20 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAF6F1] text-[#0A5C4F] hover:bg-[#0A5C4F] hover:text-white border border-[#B7D8CA] text-xs sm:text-sm font-semibold transition-colors min-h-[38px]"
                              >
                                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Hospital Reception</span>
                              </a>
                              <Link
                                href={`/leadership/${hospitalDirector.slug}`}
                                className="relative z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-[#0A5C4F] hover:text-[#07463C] border border-transparent hover:border-[#C5E1D5] hover:bg-[#F2F9F6] transition-colors min-h-[38px]"
                              >
                                <span>View Profile</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </article>
                    </ScrollReveal>
                  </div>
                </div>
              </div>

              {/* 2. General Physicians & Primary Care */}
              {generalPhysiciansGroup && (
                <ClinicalDepartmentSection group={generalPhysiciansGroup} />
              )}

              {/* Concise Transition Bar to On-Call Specialists */}
              <ScrollReveal direction="card" delay={0}>
                <div className="p-4 sm:px-5 rounded-2xl bg-[#EAF5F1] border border-[#B2DFD6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#1B4D44]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#00796B] shrink-0" aria-hidden="true" />
                    <span className="font-medium">
                      Specialists below visit on an on-call basis. Please call reception to confirm availability before visiting.
                    </span>
                  </div>
                  <a
                    href={primaryPhoneHref}
                    className="shrink-0 font-semibold text-[#00796B] hover:underline inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call {primaryPhone}</span>
                  </a>
                </div>
              </ScrollReveal>

              {/* 3–7. On-Call Specialties: General Surgery, Orthopaedics & Bone Care, Obstetrics & Gynaecology, Neurosurgery & Spine Care, Anaesthesia */}
              {onCallGroups.map((group) => (
                <ClinicalDepartmentSection key={group.id} group={group} />
              ))}

            </div>
          </Container>
        </section>

        {/* Section C (8): OPD Consultation Schedule */}
        <section id="schedule" className="py-10 sm:py-16 bg-white border-t border-[#E5EFEA]">
          <Container>
            <div className="max-w-3xl mx-auto">
              <ScrollReveal direction="heading" className="text-center mb-8">
                <span className="text-xs font-medium uppercase tracking-widest text-[#0A5C4F]">
                  OPD TIMINGS &amp; TOKEN
                </span>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-tight">
                  <span>OPD Consultation Schedule &amp; </span>
                  <span className="font-serif italic font-normal text-[#0A5C4F]">
                    Timings.
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#2E4540] font-normal mt-2">
                  Daily outpatient consultation guidelines and registration procedure for patients — दैनिक OPD परामर्श व टोकन व्यवस्था
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start mb-6">
                {/* Official OPD Schedule */}
                <ScrollReveal direction="card" delay={0}>
                  <div className="p-5 sm:p-6 bg-[#F4FAF7] rounded-2xl border-2 border-[#96C7B4] shadow-2xs space-y-3 card-hover-lift transition-all">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#0A5C4F] uppercase tracking-wider">
                        <Clock className="w-4 h-4 text-[#0A5C4F]" aria-hidden="true" />
                        <span>OPD Consultation Hours</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F9EDEE] text-[#A63F45] text-xs font-bold border border-[#ECCDD0]">
                        Sunday: General OPD Closed
                      </span>
                    </div>

                    <div>
                      <div className="text-2xl sm:text-3xl font-bold text-[#0A5C4F] tracking-tight">
                        10:00 AM – 6:00 PM
                      </div>
                      <span className="text-sm font-semibold text-[#122421]">
                        Monday–Saturday • <span className="text-[#36534E]">सोमवार से शनिवार</span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed font-normal pt-2 border-t border-[#D2E6DC]">
                      Routine consultations for acute fevers, respiratory conditions, blood pressure, and blood sugar checks. Tokens issued at Ground Floor reception. (रविवार को नियमित OPD बंद रहती है।)
                    </p>
                  </div>
                </ScrollReveal>

                {/* 24/7 Emergency & Inquiries */}
                <ScrollReveal direction="card" delay={80}>
                  <div className="p-5 sm:p-6 bg-white rounded-2xl border border-[#B7D8CA] hover:border-[#8DBDAA] shadow-2xs space-y-3 card-hover-lift transition-all">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#A63F45] uppercase tracking-wider">
                      <Clock className="w-4 h-4 text-[#A63F45]" aria-hidden="true" />
                      <span>Round-the-Clock Emergency</span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#122421]">
                      Emergency Care: Available 24/7
                    </h3>

                    <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed font-normal">
                      While General OPD closes on Sundays and after 6:00 PM, our emergency desk and on-duty resident doctors remain open 24 hours a day, 365 days a year.
                    </p>

                    <div className="pt-2.5 border-t border-[#D2E6DC] flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={primaryPhoneHref}
                        className="text-xs font-semibold text-[#0A5C4F] hover:underline inline-flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Reception: {primaryPhone}</span>
                      </a>
                      <a
                        href={emergencyPhoneHref}
                        className="text-xs font-semibold text-[#A63F45] hover:underline inline-flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#A63F45]" aria-hidden="true" />
                        <span>Emergency: {emergencyPhone}</span>
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Specialist Call Notice */}
              <ScrollReveal direction="card" delay={120}>
                <div className="p-4 sm:p-5 bg-[#E8F5F1] rounded-2xl border border-[#A9DCCB] text-[#0A5C4F] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-normal">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Visiting specialists across General Surgery, Orthopaedics, Obstetrics &amp; Gynaecology, Neurosurgery, and Anaesthesia attend on an on-call basis. Please contact Reception ({primaryPhone}) to confirm their schedule.
                    </span>
                  </div>
                  <a
                    href={primaryPhoneHref}
                    className="font-semibold underline shrink-0 hover:text-[#07463C] inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call {primaryPhone}</span>
                  </a>
                </div>

                <div className="mt-6 flex justify-center">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#0A5C4F] font-semibold text-xs sm:text-sm hover:bg-[#E8F5F1] transition-all border border-[#A9DCCB] shadow-2xs"
                  >
                    <span>View All Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Pre-Footer Call to Action */}
        <ContactCTA />
      </main>

      <Footer />
    </div>
  );
}
