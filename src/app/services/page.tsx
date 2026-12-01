import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  ArrowRight,
  Clock,
  AlertCircle,
  CheckCircle2,
  HeartPulse,
  Compass,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ContactCTA } from "@/components/shared/ContactCTA";
import { Container } from "@/components/shared/Container";
import { BotanicalBranchingTendril } from "@/components/ui/BotanicalDecorations";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import {
  emergencyServices,
  criticalCareServices,
  inpatientServices,
  surgicalServices,
  generalServices,
} from "@/content/services";
import {
  hospitalConfig,
  primaryPhone,
  primaryPhoneHref,
  emergencyPhone,
  emergencyPhoneHref,
} from "@/content/hospital";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { generateBreadcrumbJsonLd, generateServicesJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: {
    absolute: "Medical, Surgical & ICU Services in Lohardaga | Janta Hospital",
  },
  description:
    "Explore medical, surgical, ICU, critical care, inpatient ward, post-operative recovery, general OPD, 24/7 emergency care, and hospital pharmacy services at Janta Hospital, Lohardaga.",
  alternates: {
    canonical: getCanonicalUrl("/services"),
  },
  openGraph: {
    title: "Medical, Surgical & ICU Services in Lohardaga | Janta Hospital",
    description:
      "Explore medical, surgical, ICU, critical care, inpatient ward, post-operative recovery, general OPD, 24/7 emergency care, and hospital pharmacy services at Janta Hospital, Lohardaga.",
    url: getCanonicalUrl("/services"),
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
    title: "Medical, Surgical & ICU Services in Lohardaga | Janta Hospital",
    description:
      "Explore medical, surgical, ICU, critical care, inpatient ward, post-operative recovery, general OPD, 24/7 emergency care, and hospital pharmacy services at Janta Hospital, Lohardaga.",
    images: [siteConfig.defaultOgImage.url],
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([{ name: "Services", path: "/services" }]);
  const servicesJsonLd = generateServicesJsonLd();
  const { externalDiagnostics } = hospitalConfig;

  const criticalCareCard = criticalCareServices[0];
  const generalMedicineService = generalServices.find((s) => s.id === "general-medicine");
  const supportServices = generalServices.filter((s) => s.id !== "general-medicine");
  const medicalAndSurgicalCards = [
    ...(generalMedicineService ? [generalMedicineService] : []),
    ...surgicalServices,
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <Header />

      <main className="flex-1">
        {/* Page Hero */}
        <PageHero
          breadcrumbs={[{ label: "Services" }]}
          eyebrow="MEDICAL, SURGICAL &amp; ICU SERVICES"
          title="Multispeciality Care &"
          italicWord="Hospital Services"
          description="Providing 24/7 emergency care, ICU critical care support, inpatient & post-operative recovery wards, daily OPD consultations, on-call surgical specialists, and a 24-hour pharmacy in Powergunj, Lohardaga."
          action={
            <>
              <a
                href={emergencyPhoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#A63F45] text-white font-semibold text-xs sm:text-sm hover:bg-[#8E3339] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63F45]"
              >
                <Phone className="w-4 h-4 text-white animate-call-ring" aria-hidden="true" />
                <span>Emergency Helpline ({emergencyPhone})</span>
              </a>
              <Link
                href="/doctors"
                prefetch={false}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#122421] font-medium text-xs sm:text-sm hover:bg-gray-50 transition-colors border border-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C4F]"
              >
                <span>View Our Doctors</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#0A5C4F]" aria-hidden="true" />
              </Link>
            </>
          }
        />

        {/* Emergency Care Strip */}
        <section className="py-3.5 sm:py-4 bg-[#F9EDEE] text-[#471E21] border-b border-[#ECCDD0]">
          <Container>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5 font-semibold text-[#471E21] text-sm sm:text-base">
                <span className="w-2.5 h-2.5 rounded-full bg-[#A63F45] shrink-0 animate-pulse" />
                <span>24/7 Emergency Medical Care Active — Walk-ins Welcome (24 घंटे इमरजेंसी सेवा उपलब्ध)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[#A63F45] font-medium text-xs sm:text-sm">Emergency Helpline:</span>
                <a
                  href={emergencyPhoneHref}
                  className="font-mono font-semibold text-[#A63F45] text-sm sm:text-base hover:underline inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A63F45]" aria-hidden="true" />
                  <span>{emergencyPhone}</span>
                </a>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION 1: Emergency & Critical Care                         */}
        {/* ============================================================ */}
        <section id="emergency" className="py-10 sm:py-14 lg:py-16 bg-[#FAFCFA] border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-7 sm:mb-9">
              <span className="px-3 py-1 rounded-full bg-[#F9EDEE] text-[#A63F45] text-xs font-semibold uppercase tracking-wider border border-[#ECCDD0] inline-block mb-2">
                URGENT &amp; INTENSIVE CARE
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#122421] tracking-tight leading-snug">
                <span>Emergency &amp; </span>
                <span className="text-[#A63F45]">Critical Care</span>
              </h2>
              <p className="text-sm sm:text-base text-[#2E4540] mt-2 leading-relaxed">
                Immediate 24-hour emergency triage and stabilization alongside our physical Intensive Care Unit (ICU) supporting close patient monitoring in Lohardaga.
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {/* 24/7 Emergency Feature Block */}
              <ScrollReveal direction="card" delay={0}>
                <div className="group relative rounded-3xl bg-white border-2 border-[#ECCDD0] hover:border-[#DDA5AB] p-6 sm:p-8 lg:p-10 shadow-xs card-hover-lift transition-colors">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    <div className="lg:col-span-7 space-y-4 sm:space-y-5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9EDEE] text-[#A63F45] border border-[#ECCDD0] text-xs font-semibold tracking-wider">
                          <span className="w-2 h-2 rounded-full bg-[#A63F45] animate-pulse" aria-hidden="true" />
                          24/7 Emergency Care
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-xs font-medium border border-[#B7D8CA]">
                          Verified On Premises
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight leading-snug">
                          <Link
                            href="/emergency"
                            className="hover:underline after:absolute after:inset-0 after:z-[15]"
                          >
                            <span>24/7 Emergency Care &amp; </span>
                            <span className="text-[#A63F45]">Immediate Stabilization</span>
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed">
                          Prompt clinical triage, medical oxygen support, emergency injections, and primary stabilization for acute fevers, trauma, and sudden health crises around the clock — अचानक तबीयत खराब होने या चोट लगने पर 24 घंटे तुरंत प्राथमिक उपचार उपलब्ध है।
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {emergencyServices[0].keyFeatures.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#122421]">
                            <CheckCircle2 className="w-4 h-4 text-[#A63F45] shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="leading-snug">{feat}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        <a
                          href={emergencyPhoneHref}
                          className="relative z-20 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#A63F45] text-white font-semibold text-sm hover:bg-[#8E3339] transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A63F45] min-h-[44px]"
                        >
                          <Phone className="w-4 h-4 text-white animate-call-ring shrink-0" aria-hidden="true" />
                          <span>Emergency Call: {emergencyPhone}</span>
                        </a>
                        <Link
                          href="/emergency"
                          className="relative z-20 inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-white text-[#A63F45] border border-[#ECCDD0] hover:bg-[#F9EDEE] text-xs sm:text-sm font-semibold transition-colors"
                        >
                          <span>View Emergency Details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#A63F45]" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <div className="relative rounded-2xl overflow-hidden border border-[#D5E5DE] shadow-xs group bg-[#F0F6F3]">
                        <div className="aspect-[4/3] relative w-full overflow-hidden">
                          <Image
                            src="/images/gallery-entrance.webp"
                            alt="24-hour ground-floor emergency ramp and reception entrance at Janta Hospital Lohardaga"
                            fill
                            sizes="(max-width: 1024px) 100vw, 420px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            priority
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* ICU & Critical Care Horizontal Highlight Card */}
              {criticalCareCard && (
                <ScrollReveal direction="card" delay={60}>
                  <div className="group relative rounded-3xl bg-white border-2 border-[#C5E1D5] hover:border-[#0A5C4F] p-6 sm:p-8 shadow-2xs card-hover-lift transition-all">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex items-start gap-4 sm:gap-5 flex-1">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F9EDEE] text-[#A63F45] border border-[#ECCDD0] flex items-center justify-center shrink-0">
                          <HeartPulse className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-[11px] font-semibold uppercase tracking-wider border border-[#B7D8CA]">
                              {criticalCareCard.badge}
                            </span>
                            <span className="text-xs text-[#475B57] font-medium">
                              {criticalCareCard.availability}
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors">
                            <Link
                              href="/services/critical-care"
                              className="hover:underline after:absolute after:inset-0 after:z-[15]"
                            >
                              {criticalCareCard.name}
                            </Link>
                          </h3>
                          <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed max-w-2xl">
                            {criticalCareCard.shortDescription}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <a
                          href={emergencyPhoneHref}
                          className="relative z-20 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#A63F45] hover:bg-[#8E3339] text-white text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
                        >
                          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Check ICU Availability</span>
                        </a>
                        <Link
                          href="/services/critical-care"
                          className="relative z-20 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0A5C4F] border border-[#B7D8CA] hover:bg-[#EAF6F1] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
                        >
                          <span>View ICU Details</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION 2: Medical & Surgical Specialties                    */}
        {/* ============================================================ */}
        <section id="surgery" className="relative py-12 sm:py-16 bg-white border-b border-[#E5EFEA] overflow-hidden">
          <BotanicalBranchingTendril className="opacity-20 sm:opacity-25" />

          <Container className="relative z-10">
            <ScrollReveal direction="heading" className="max-w-3xl mb-8 sm:mb-10">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-xs font-semibold uppercase tracking-wider border border-[#B7D8CA]">
                  MEDICAL &amp; SURGICAL SPECIALTIES
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAFCFA] text-[#475B57] text-xs font-medium border border-[#D2E6DC]">
                  Resident Physicians + On-Call Specialists
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#122421] tracking-tight leading-snug">
                <span>Medical &amp; Surgical </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Specialties.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed mt-2">
                Daily physician consultations in General Medicine alongside on-call specialist evaluations across General Surgery, Orthopaedic Surgery, Laparoscopic Surgery, and Neurosurgery — सामान्य चिकित्सा परामर्श एवं अनुभवी ऑन-कॉल सर्जनों द्वारा परामर्श।
              </p>

              <div className="mt-4 p-4 rounded-2xl bg-[#FAFCFA] border border-[#D2E6DC] text-xs text-[#475B57] leading-relaxed flex items-start gap-2.5 shadow-2xs">
                <AlertCircle className="w-4 h-4 text-[#0A5C4F] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="text-[#122421] font-semibold block mb-0.5">
                    On-Call Specialist Consultations &amp; Scheduling Policy:
                  </strong>
                  Surgical, orthopaedic, gynaecological, neurosurgical, and anaesthesia specialists attend on an on-call basis upon clinical confirmation. Contact reception (
                  <a href={primaryPhoneHref} className="font-semibold text-[#0A5C4F] hover:underline">
                    {primaryPhone}
                  </a>
                  ) or{" "}
                  <Link href="/doctors" className="font-semibold text-[#0A5C4F] hover:underline">
                    view all 10 clinical doctors
                  </Link>{" "}
                  to schedule consultations.
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {medicalAndSurgicalCards.map((service, idx) => (
                <ScrollReveal key={service.id} direction="card" delay={idx * 60}>
                  <ServiceCard service={service} />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION 3: Inpatient & Recovery Care                         */}
        {/* ============================================================ */}
        <section id="inpatient" className="py-12 sm:py-16 bg-[#F6FAF8] border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                WARD &amp; RECOVERY FACILITIES
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug">
                <span>Inpatient &amp; </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Recovery Care.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed mt-2">
                Confirmed general inpatient ward care and supervised post-operative recovery and observation for admitted patients recovering from acute illness or surgery.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
              {inpatientServices.map((service, idx) => (
                <ScrollReveal key={service.id} direction="card" delay={idx * 70}>
                  <ServiceCard service={service} />
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ============================================================ */}
        {/* SECTION 4: Outpatient & Clinical Support                     */}
        {/* ============================================================ */}
        <section id="general-services" className="py-12 sm:py-16 bg-white border-b border-[#E5EFEA]">
          <Container>
            <ScrollReveal direction="heading" className="max-w-3xl mb-8 sm:mb-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0A5C4F]">
                OUTPATIENT &amp; CLINICAL SUPPORT
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#122421] tracking-tight mt-1 leading-snug">
                <span>Pharmacy, Dressing &amp; </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Support Services.
                </span>
              </h2>
              <p className="text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed mt-2">
                24/7 on-site medicine dispensary, sterile dressing and injection support, Monday–Saturday outpatient clinics, and assistance with nearby external X-ray access.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
              {supportServices.map((service, idx) => (
                <ScrollReveal key={service.id} direction="card" delay={idx * 60}>
                  <ServiceCard service={service} priority={idx === 0} />
                </ScrollReveal>
              ))}

              {/* External X-ray Access Card (Explicitly External, Not In-House) */}
              <ScrollReveal direction="card" delay={120}>
                <article className="rounded-2xl sm:rounded-3xl border border-[#B7D8CA] hover:border-[#8DBDAA] bg-[#F4FAF7] shadow-2xs p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#0A5C4F] text-xs font-semibold uppercase tracking-wider border border-[#B7D8CA]">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>External Access</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2E4540] border border-[#D2E6DC] text-[11px] font-medium">
                      ~150m Nearby
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#122421] leading-snug">
                      {externalDiagnostics.name}
                    </h3>
                    <p className="text-xs font-medium text-[#0A5C4F] mt-0.5">
                      {externalDiagnostics.hindiLabel}
                    </p>
                    <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed mt-2">
                      {externalDiagnostics.description}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-[#DCECE4] text-xs text-[#475B57] leading-relaxed">
                    <strong>Note:</strong> This is an external diagnostic facility nearby, not an in-house hospital X-ray unit.
                  </div>

                  <a
                    href={primaryPhoneHref}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white text-[#0A5C4F] hover:bg-[#0A5C4F] hover:text-white border border-[#B7D8CA] text-xs sm:text-sm font-semibold transition-colors min-h-[40px]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reception Guidance ({primaryPhone})</span>
                  </a>
                </article>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* Patient Access Protocol */}
        <section className="py-10 sm:py-16 bg-[#F6FAF8]">
          <Container>
            <ScrollReveal direction="heading" className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-medium uppercase tracking-widest text-[#0A5C4F]">
                PATIENT ACCESS PROTOCOL
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#122421] tracking-tight mt-1 leading-tight">
                <span>How to Access Care at </span>
                <span className="font-serif italic font-normal text-[#0A5C4F]">
                  Janta Hospital.
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-[#2E4540] font-normal mt-2">
                Clear guidance for 24/7 emergency care, ICU/inpatient enquiries, OPD consultations, and the hospital pharmacy.
              </p>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
              <ScrollReveal direction="card" delay={0}>
                <div className="p-6 bg-[#F9EDEE]/50 rounded-2xl border border-[#ECCDD0] shadow-2xs space-y-3 text-[#471E21]">
                  <div className="w-10 h-10 rounded-xl bg-[#A63F45] text-white flex items-center justify-center font-semibold text-sm shadow-2xs">
                    01
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#A63F45]">
                    24/7 Emergency &amp; ICU Triage
                  </h3>
                  <p className="text-xs sm:text-sm text-[#471E21] leading-relaxed font-normal">
                    Bring acute or urgent patients directly to our Ground Floor entrance anytime. Duty doctors evaluate and coordinate stabilization or ICU supervision.
                  </p>
                  <div className="pt-2">
                    <a
                      href={emergencyPhoneHref}
                      className="text-xs sm:text-sm font-medium text-[#A63F45] hover:underline inline-flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#A63F45]" aria-hidden="true" />
                      <span>Helpline: {emergencyPhone}</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="card" delay={80}>
                <div className="p-6 bg-white rounded-2xl border border-[#D5E5DE] shadow-2xs space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F5F1] text-[#0A5C4F] flex items-center justify-center font-semibold text-sm">
                    02
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#122421]">
                    OPD &amp; Specialist Visits
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed font-normal">
                    General OPD runs Monday to Saturday, 10:00 AM – 6:00 PM (closed Sundays). Register at reception for consultation tokens and on-call specialist coordination.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/doctors"
                      className="text-xs sm:text-sm font-medium text-[#0A5C4F] hover:underline inline-flex items-center gap-1"
                    >
                      <span>View Our Doctors</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="card" delay={160}>
                <div className="p-6 bg-white rounded-2xl border border-[#D5E5DE] shadow-2xs space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F5F1] text-[#0A5C4F] flex items-center justify-center font-semibold text-sm">
                    03
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#122421]">
                    Ward Admission &amp; Pharmacy
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2E4540] leading-relaxed font-normal">
                    Contact reception for inpatient ward and post-operative recovery guidance, and fill prescriptions 24/7 at our ground-floor pharmacy counter.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/services/inpatient-care"
                      className="text-xs sm:text-sm font-medium text-[#0A5C4F] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Inpatient &amp; Recovery Info</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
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
