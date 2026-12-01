import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Phone,
  ShieldCheck,
  ArrowRight,
  Building2,
  Stethoscope,
  Bone,
  HeartHandshake,
  Brain,
  Syringe,
  type LucideIcon,
} from "lucide-react";
import {
  allDoctors,
  departmentGroups,
  doctorsData,
  type Doctor,
} from "@/content/doctors";
import { hospitalDirector } from "@/content/leadership";
import { hospitalConfig, primaryPhone, primaryPhoneHref } from "@/content/hospital";
import { Badge } from "@/components/shared/Badge";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { DoctorPortrait } from "@/components/doctors/DoctorPortrait";
import { LeadershipPortrait } from "@/components/leadership/LeadershipPortrait";

interface HomepageSpecialistDepartmentConfig {
  id: string;
  title: string;
  hindiLabel: string;
  layout: "grid-3" | "horizontal-2" | "horizontal-single";
  icon: LucideIcon;
}

const HOMEPAGE_SPECIALIST_DEPARTMENTS: HomepageSpecialistDepartmentConfig[] = [
  {
    id: "general-surgery",
    title: "General & Laparoscopic Surgery",
    hindiLabel: "जनरल सर्जरी",
    layout: "grid-3",
    icon: Stethoscope,
  },
  {
    id: "orthopaedics",
    title: "Orthopaedics & Bone Care",
    hindiLabel: "हड्डी एवं जोड़",
    layout: "horizontal-2",
    icon: Bone,
  },
  {
    id: "obstetrics-gynaecology",
    title: "Obstetrics & Gynaecology",
    hindiLabel: "स्त्री एवं प्रसूति रोग",
    layout: "horizontal-single",
    icon: HeartHandshake,
  },
  {
    id: "neurosurgery",
    title: "Neurosurgery & Spine Care",
    hindiLabel: "मस्तिष्क एवं रीढ़",
    layout: "horizontal-single",
    icon: Brain,
  },
  {
    id: "anaesthesia",
    title: "Anaesthesia",
    hindiLabel: "एनेस्थीसिया",
    layout: "horizontal-single",
    icon: Syringe,
  },
];

function HomepageSpecialistActions({
  doctor,
  phoneHref,
  fullWidthPrimary = false,
}: {
  doctor: Doctor;
  phoneHref: string;
  fullWidthPrimary?: boolean;
}) {
  return (
    <>
      <a
        href={phoneHref}
        className={`relative z-20 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E0F2F1] hover:bg-[#00796B] text-[#00695C] hover:text-white border border-[#80CBC4] text-xs font-semibold transition-colors min-h-[36px] whitespace-nowrap ${
          fullWidthPrimary ? "flex-1" : ""
        }`}
      >
        <Phone className="w-3 h-3 shrink-0" aria-hidden="true" />
        <span>Check Availability</span>
      </a>
      <Link
        href={`/doctors/${doctor.id}`}
        className="relative z-20 inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white hover:bg-[#EAF6F1] text-[#0A5C4F] border border-[#B7D8CA] text-xs font-semibold transition-colors min-h-[36px] shrink-0 whitespace-nowrap"
        aria-label={`View profile for ${doctor.name}`}
      >
        <span>Profile</span>
        <ArrowRight className="w-3 h-3 shrink-0" aria-hidden="true" />
      </Link>
    </>
  );
}

function HomepageSpecialistCard({
  doctor,
  phoneHref,
  layout,
}: {
  doctor: Doctor;
  phoneHref: string;
  layout: HomepageSpecialistDepartmentConfig["layout"];
}) {
  if (layout === "grid-3") {
    return (
      <div className="group relative rounded-2xl p-4 bg-white border border-[#B0DCD2] hover:border-[#00796B] shadow-2xs transition-all">
        <div className="space-y-3">
          <div className="w-36 mx-auto">
            <DoctorPortrait doctor={doctor} />
          </div>

          <div className="space-y-0.5 text-center sm:text-left">
            <h5 className="text-base font-semibold text-[#122421] group-hover:text-[#00695C] transition-colors leading-snug">
              <Link
                href={`/doctors/${doctor.id}`}
                className="hover:underline after:absolute after:inset-0 after:z-[15]"
              >
                {doctor.name}
              </Link>
            </h5>
            <p className="text-xs font-medium text-[#00695C]">{doctor.role}</p>
          </div>
        </div>

        <div className="pt-3 mt-3 border-t border-[#D2E6DC]/70 flex flex-wrap items-center gap-2">
          <HomepageSpecialistActions
            doctor={doctor}
            phoneHref={phoneHref}
            fullWidthPrimary
          />
        </div>
      </div>
    );
  }

  if (layout === "horizontal-2") {
    return (
      <div className="group relative rounded-2xl p-4 bg-white border border-[#B0DCD2] hover:border-[#00796B] shadow-2xs transition-all">
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
          <div className="w-32 sm:w-36 shrink-0 mx-auto sm:mx-0">
            <DoctorPortrait doctor={doctor} />
          </div>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-3 text-center sm:text-left">
            <div className="space-y-0.5">
              <h5 className="text-base font-semibold text-[#122421] group-hover:text-[#00695C] transition-colors leading-snug">
                <Link
                  href={`/doctors/${doctor.id}`}
                  className="hover:underline after:absolute after:inset-0 after:z-[15]"
                >
                  {doctor.name}
                </Link>
              </h5>
              <p className="text-xs font-medium text-[#00695C]">{doctor.role}</p>
              {doctor.keySpecialties?.[0] && (
                <p className="text-xs text-[#475B57] leading-snug pt-1">
                  {doctor.keySpecialties[0]}
                </p>
              )}
            </div>

            <div className="pt-2.5 border-t border-[#D2E6DC]/70 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <HomepageSpecialistActions doctor={doctor} phoneHref={phoneHref} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative rounded-2xl p-4 bg-white border border-[#B0DCD2] hover:border-[#00796B] shadow-2xs transition-all">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 min-w-0 flex-1">
          <div className="w-32 sm:w-36 shrink-0 mx-auto sm:mx-0">
            <DoctorPortrait doctor={doctor} />
          </div>

          <div className="min-w-0 flex-1 space-y-1 text-center sm:text-left self-center">
            <h5 className="text-base sm:text-lg font-semibold text-[#122421] group-hover:text-[#00695C] transition-colors leading-snug">
              <Link
                href={`/doctors/${doctor.id}`}
                className="hover:underline after:absolute after:inset-0 after:z-[15]"
              >
                {doctor.name}
              </Link>
            </h5>
            <p className="text-xs sm:text-sm font-medium text-[#00695C]">
              {doctor.role}
            </p>
            {doctor.keySpecialties?.[0] && (
              <p className="text-xs text-[#475B57] leading-relaxed pt-0.5">
                {doctor.keySpecialties[0]}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-end gap-2 shrink-0 pt-2.5 lg:pt-0 border-t lg:border-t-0 border-[#D2E6DC]/70">
          <HomepageSpecialistActions doctor={doctor} phoneHref={phoneHref} />
        </div>
      </div>
    </div>
  );
}

export function MeetOurDoctors() {
  const phoneHref = primaryPhoneHref;
  const generalPhysicians = allDoctors.filter((d) => d.category === "General Physicians");
  const drParwej = generalPhysicians.find((d) => d.id === "dr-parwej-alam") || generalPhysicians[0];
  const drRahbar = generalPhysicians.find((d) => d.id === "dr-rahbar-bharti") || generalPhysicians[1];
  const groupedSpecialists = HOMEPAGE_SPECIALIST_DEPARTMENTS.map((cfg) => ({
    ...cfg,
    doctors: departmentGroups.find((g) => g.id === cfg.id)?.doctors ?? [],
  })).filter((g) => g.doctors.length > 0);

  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="relative w-full py-12 sm:py-16 lg:py-20 bg-[#FAFCFA] text-[#122421] border-b border-[#E5EFEA] overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Section Header */}
        <ScrollReveal direction="heading" className="max-w-2xl mb-8 sm:mb-10">
          <Badge variant="mint" dot className="mb-2 sm:mb-3">
            {doctorsData.eyebrow}
          </Badge>
          <h2
            id="doctors-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#122421] leading-snug py-0.5"
          >
            <span>Our Clinical </span>
            <span className="font-serif italic font-normal text-[#0A5C4F]">Doctors</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed">
            Resident general physicians with 24-hour hospital medical coverage and visiting specialists in Lohardaga. (24 घंटे फिजिशियन कवरेज और ऑन-कॉल विशेषज्ञ टीम।)
          </p>
        </ScrollReveal>

        {/* ============================================================ */}
        {/* Enhanced Director Section: Jiyaul Ansari (Hospital Director) */}
        {/* ============================================================ */}
        <ScrollReveal direction="card" delay={0} className="mb-10 sm:mb-12">
          <div className="group relative w-full rounded-3xl p-5 sm:p-7 lg:p-8 bg-gradient-to-br from-white via-[#F7FCF9] to-[#EAF5F1] border-2 border-[#96C7B4] hover:border-[#0A5C4F] shadow-xs flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-8 card-hover-lift overflow-hidden transition-colors">
            {/* Subtle Decorative Background Watermark */}
            <div
              className="pointer-events-none absolute -right-12 -bottom-12 w-64 h-64 opacity-[0.035] bg-[radial-gradient(#0A5C4F_2px,transparent_2px)] [background-size:16px_16px]"
              aria-hidden="true"
            />

            {/* Director Portrait Slot in 4:5 ratio */}
            <div className="w-36 sm:w-44 md:w-48 shrink-0 mx-auto lg:mx-0">
              <LeadershipPortrait leader={hospitalDirector} priority />
            </div>

            {/* Director Details & Narrative */}
            <div className="flex-1 flex flex-col justify-between space-y-4 w-full text-center lg:text-left">
              <div>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#0A5C4F] text-white text-xs font-semibold tracking-wide uppercase">
                    {hospitalDirector.badge}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5F1] text-[#0A5C4F] border border-[#B7D8CA] text-xs font-medium">
                    Executive Governance
                  </span>
                  <span className="text-xs text-[#526661] font-medium hidden sm:inline">
                    • प्रशासनिक नेतृत्व
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug">
                  <Link
                    href={`/leadership/${hospitalDirector.slug}`}
                    className="hover:underline after:absolute after:inset-0 after:z-[15]"
                  >
                    {hospitalDirector.name}
                  </Link>
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#0A5C4F] mt-0.5">
                  {hospitalDirector.designation} &bull; Janta Hospital, Lohardaga
                </p>

                <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed mt-2.5 max-w-3xl">
                  {hospitalDirector.introduction}
                </p>

                {/* Hindi Care & Administration Note */}
                <div className="mt-3 p-3 sm:p-3.5 rounded-2xl bg-white/90 border border-[#B7D8CA] text-xs text-[#2E4540] leading-relaxed flex items-center justify-center lg:justify-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#0A5C4F] shrink-0" aria-hidden="true" />
                  <span>{hospitalDirector.hindiSummary}</span>
                </div>
              </div>

              {/* 3 Core Operational Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                <div className="p-3 rounded-xl bg-white border border-[#D2E6DC] text-xs">
                  <strong className="text-[#0A5C4F] block font-semibold mb-0.5">Facility Management</strong>
                  <span className="text-[#475B57] text-[11px]">Clean, maintained premises &amp; functional utilities</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#D2E6DC] text-xs">
                  <strong className="text-[#0A5C4F] block font-semibold mb-0.5">Reception Coordination</strong>
                  <span className="text-[#475B57] text-[11px]">Ground-floor token assistance &amp; visitor direction</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-[#D2E6DC] text-xs">
                  <strong className="text-[#0A5C4F] block font-semibold mb-0.5">Clinical Collaboration</strong>
                  <span className="text-[#475B57] text-[11px]">Supporting doctor schedules with Dr. Parwej Alam</span>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-3 border-t border-[#D2E6DC]/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 w-full sm:w-auto">
                  <Link
                    href={`/leadership/${hospitalDirector.slug}`}
                    className="relative z-20 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A5C4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#07463C] transition-colors shadow-2xs min-h-[38px]"
                  >
                    <span>View Full Leadership Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <a
                    href={phoneHref}
                    className="relative z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#0A5C4F] border border-[#B7D8CA] hover:bg-[#EAF6F1] text-xs sm:text-sm font-semibold transition-colors min-h-[38px]"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Administrative Enquiries ({primaryPhone})</span>
                  </a>
                </div>
                <span className="text-xs text-[#526661] font-medium hidden sm:inline mx-auto sm:mx-0">
                  Main Road, Powergunj, Lohardaga
                </span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* ============================================================ */}
        {/* BLOCK 1: General Physicians (Primary Focus, 24/7 Coverage)   */}
        {/* ============================================================ */}
        <div className="mb-10 sm:mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-xs font-semibold uppercase tracking-wider border border-[#B7D8CA]">
              General Physicians • 24/7 Hospital Coverage
            </span>
            <span className="text-xs text-[#475B57] font-medium hidden sm:inline">
              Daily Outpatient (OPD) Consultations
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            
            {/* Featured: Dr. Parwej Alam (Consulting Physician) */}
            <ScrollReveal direction="card" delay={0} className="lg:col-span-7 flex">
              <div className="group relative w-full rounded-3xl p-5 sm:p-6 bg-linear-to-b from-white to-[#F7FCF9] border-2 border-[#96C7B4] hover:border-[#0A5C4F] shadow-xs flex flex-col sm:flex-row gap-5 items-center justify-between card-hover-lift transition-colors">
                {/* Doctor Portrait Slot in 4:5 ratio */}
                <div className="w-36 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0">
                  <DoctorPortrait doctor={drParwej} priority />
                </div>

                {/* Doctor Details */}
                <div className="flex-1 flex flex-col justify-between space-y-3 w-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0A5C4F] text-white text-[11px] font-semibold tracking-wide">
                        Consulting Physician
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5F1] text-[#0A5C4F] border border-[#B7D8CA] text-[11px] font-medium">
                        24/7 Coverage
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug">
                      <Link
                        href="/doctors/dr-parwej-alam"
                        className="hover:underline after:absolute after:inset-0 after:z-[15]"
                      >
                        {drParwej.name}
                      </Link>
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-[#0A5C4F] mt-0.5">
                      {drParwej.role}
                    </p>

                    <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed mt-2">
                      हॉस्पिटल में 24/7 फिजिशियन व ड्यूटी डॉक्टर कवरेज उपलब्ध रहती है। बुखार, पेट दर्द, शुगर, बीपी एवं सामान्य बीमारियों के लिए नियमित OPD परामर्श।
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D2E6DC]/70 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <a
                        href={phoneHref}
                        className="relative z-20 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0A5C4F] text-white text-xs sm:text-sm font-semibold hover:bg-[#07463C] transition-colors shadow-2xs min-h-[38px]"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-200" aria-hidden="true" />
                        <span>Check Availability</span>
                      </a>
                      <Link
                        href="/doctors/dr-parwej-alam"
                        className="relative z-20 inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C4F] hover:underline px-2.5 py-2 rounded-lg hover:bg-[#E8F5F1] transition-colors"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                    <span className="text-xs text-[#475B57] font-medium">
                      Ground Floor OPD
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* General Physician: Dr. Rahbar Bharti */}
            <ScrollReveal direction="card" delay={80} className="lg:col-span-5 flex">
              <div className="group relative w-full rounded-3xl p-5 sm:p-6 bg-white border border-[#B7D8CA] hover:border-[#0A5C4F] shadow-2xs flex flex-col justify-between card-hover-lift transition-colors">
                <div className="flex flex-col sm:flex-row gap-4 items-center">
                  <div className="w-32 sm:w-36 shrink-0 mx-auto sm:mx-0">
                    <DoctorPortrait doctor={drRahbar} />
                  </div>

                  <div className="flex-1 space-y-1 w-full">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E8F5F1] text-[#0A5C4F] border border-[#B7D8CA] text-[10px] font-semibold uppercase tracking-wider">
                      General Physician
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold text-[#122421] group-hover:text-[#0A5C4F] transition-colors leading-snug">
                      <Link
                        href="/doctors/dr-rahbar-bharti"
                        className="hover:underline after:absolute after:inset-0 after:z-[15]"
                      >
                        {drRahbar.name}
                      </Link>
                    </h3>
                    <p className="text-xs font-medium text-[#0A5C4F]">
                      {drRahbar.specialty}
                    </p>
                    <p className="text-xs text-[#2E4540] font-normal leading-relaxed pt-1">
                      {drRahbar.availabilityDetails}
                    </p>
                  </div>
                </div>

                <div className="pt-3 mt-4 border-t border-[#D2E6DC]/70 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <a
                      href={phoneHref}
                      className="relative z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#EAF6F1] text-[#0A5C4F] hover:bg-[#0A5C4F] hover:text-white border border-[#B7D8CA] text-xs font-semibold transition-colors min-h-[38px]"
                    >
                      <Phone className="w-3 h-3" aria-hidden="true" />
                      <span>Check Availability</span>
                    </a>
                    <Link
                      href="/doctors/dr-rahbar-bharti"
                      className="relative z-20 inline-flex items-center gap-1 text-xs font-semibold text-[#0A5C4F] hover:underline px-2 py-2 rounded-lg hover:bg-[#E8F5F1] transition-colors"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                  <span className="text-xs text-[#475B57] font-medium">
                    24/7 ड्यूटी कवरेज
                  </span>
                </div>
              </div>
            </ScrollReveal>

          </div>

          {/* 24/7 Hospital Coverage Note */}
          <div className="mt-3.5 px-4 py-2.5 rounded-xl bg-[#F4FAF7] border border-[#D2E6DC] text-xs text-[#2E4540] leading-relaxed flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0A5C4F] shrink-0" aria-hidden="true" />
            <span>
              <strong>24/7 कवरेज स्पष्टीकरण:</strong> 24 घंटे का लेबल हॉस्पिटल में फिजिशियन व ड्यूटी डॉक्टर्स (RMO) की सतत उपस्थिति को दर्शाता है, किसी एक डॉक्टर के लगातार ऑनसाइट रहने को नहीं।
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* BLOCK 2: On-Call Specialists Organized by Department         */}
        {/* ============================================================ */}
        <div className="mb-10 sm:mb-12 rounded-3xl p-5 sm:p-7 lg:p-8 bg-[#F0F8F5] border-2 border-[#B2DFD6] shadow-2xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-[#E0F2F1] text-[#00695C] text-xs font-semibold uppercase tracking-wider border border-[#80CBC4] inline-block">
                  ON-CALL SPECIALISTS NETWORK
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2A6B62] text-[11px] font-medium border border-[#B2DFDB]">
                  8 Specialists • 5 Departments
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#122421] tracking-tight leading-snug">
                Visiting Specialist Doctors &amp; Surgeons
              </h3>
              <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed mt-1">
                विशेषज्ञ डॉक्टर क्लिनिकल आवश्यकता एवं रिसेप्शन पुष्टि के अनुसार ऑन-कॉल उपलब्ध रहते हैं।
              </p>
            </div>
          </div>

          {/* 5 Organized Clinical Department Groups */}
          <div className="space-y-6">
            {groupedSpecialists.map((dept) => {
              const Icon = dept.icon;
              const gridClass =
                dept.layout === "grid-3"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start"
                  : dept.layout === "horizontal-2"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4 items-start"
                  : "space-y-3";

              return (
                <div
                  key={dept.id}
                  className="pt-5 border-t border-[#CBE4DC] space-y-3.5"
                >
                  {/* Department Heading Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-lg bg-white border border-[#B2DFDB] text-[#00695C] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <h4 className="text-base sm:text-lg font-semibold text-[#122421] leading-snug">
                          {dept.title}
                        </h4>
                        <span className="text-xs font-medium text-[#2A6B62]">
                          • {dept.hindiLabel}
                        </span>
                      </div>
                    </div>

                    <span className="text-[11px] font-medium text-[#00695C] bg-white px-2.5 py-0.5 rounded-full border border-[#CBE4DC]">
                      On-call
                    </span>
                  </div>

                  {/* Department Doctors */}
                  <div className={gridClass}>
                    {dept.doctors.map((doc, idx) => (
                      <ScrollReveal
                        key={doc.id}
                        direction="card"
                        delay={idx * 50}
                      >
                        <HomepageSpecialistCard
                          doctor={doc}
                          phoneHref={phoneHref}
                          layout={dept.layout}
                        />
                      </ScrollReveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-xs text-[#2A6B62] pt-2 border-t border-[#CBE4DC] font-medium">
            Specialists are available on call. Please contact the hospital reception (
            <a href={phoneHref} className="font-semibold underline hover:text-[#07463C]">
              {primaryPhone}
            </a>
            ) to confirm availability before visiting.
          </p>
        </div>

        {/* ============================================================ */}
        {/* BLOCK 3: Doctor Consultation & OPD Timings                   */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center bg-white rounded-3xl p-5 sm:p-7 border border-[#B7D8CA] shadow-2xs mb-8">
          
          {/* Professional Clinical Reception & Appointment Desk Photo (5 cols) */}
          <div className="lg:col-span-5 relative w-full aspect-[16/11] rounded-2xl overflow-hidden border border-[#D2E6DC] shadow-2xs">
            <Image
              src="/images/services/service-appointment-desk.webp"
              alt="Hospital reception and appointment desk for OPD consultation tokens at Janta Hospital Lohardaga"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/60 via-black/15 to-transparent" aria-hidden="true" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white drop-shadow-xs">
              <span className="text-xs font-semibold">
                Ground Floor Reception &amp; OPD Token Desk
              </span>
              <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs font-medium">
                OPD Desk
              </span>
            </div>
          </div>

          {/* Timings & Token Protocol (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F5F1] text-[#0A5C4F] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#C2EADB]">
                <Clock className="w-3.5 h-3.5 text-[#0A5C4F]" aria-hidden="true" />
                <span>Official OPD Schedule &amp; Token Protocol</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#122421] leading-snug">
                Doctor Consultation &amp; OPD Timings
              </h3>
            </div>

            {/* Prominent OPD Timings Display */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#F4FAF7] border-2 border-[#96C7B4] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#D2E6DC] pb-3">
                <div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#0A5C4F]">
                    General OPD Consultation Hours
                  </span>
                  <div className="text-2xl sm:text-3xl font-bold text-[#0A5C4F] mt-0.5 tracking-tight">
                    10:00 AM – 6:00 PM
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#122421]">
                    Monday to Saturday • <span className="text-[#36534E]">सोमवार से शनिवार</span>
                  </span>
                </div>
                <div className="self-start sm:self-center">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F9EDEE] text-[#A63F45] text-xs font-bold border border-[#ECCDD0]">
                    Sunday: Closed (रविवार बंद)
                  </span>
                </div>
              </div>

              {/* Supporting Emergency & Specialist Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs">
                <div className="p-2.5 rounded-xl bg-white border border-[#D2E6DC] flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#A63F45] shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#A63F45] block font-semibold">24/7 Emergency Care</strong>
                    <span className="text-[#2E4540]">आपातकालीन सेवा और ड्यूटी डॉक्टर 24 घंटे, 365 दिन उपलब्ध।</span>
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#D2E6DC] flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0A5C4F] shrink-0 mt-1" />
                  <div>
                    <strong className="text-[#0A5C4F] block font-semibold">On-Call Specialists</strong>
                    <span className="text-[#2E4540]">सर्जन व विशेषज्ञ डॉक्टर क्लिनिकल पुष्टि पर ऑन-कॉल उपलब्ध।</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#2E4540] leading-relaxed">
              <strong>टोकन व परामर्श निर्देश:</strong> OPD पर्ची रोज़ सुबह Ground Floor Reception पर बनती है। OPD का समय सुबह 10:00 बजे से शाम 6:00 बजे तक (सोमवार से शनिवार) रहता है। रविवार को नियमित OPD बंद रहती है, परंतु आपातकालीन (Emergency) विभाग 24 घंटे खुला रहता है।
            </p>
          </div>

        </div>

        {/* Action Bar: View All Doctors & Call CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/doctors"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0A5C4F] text-white font-semibold text-xs sm:text-sm hover:bg-[#07463C] transition-colors shadow-xs min-h-[44px]"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <a
            href={phoneHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#EAF6F1] text-[#0A5C4F] font-semibold text-xs sm:text-sm hover:bg-[#D5EFE5] transition-colors border border-[#B7D8CA] min-h-[44px]"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call Reception ({primaryPhone})</span>
          </a>
        </div>

      </div>
    </section>
  );
}
