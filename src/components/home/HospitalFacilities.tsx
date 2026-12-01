import Link from "next/link";
import {
  HeartPulse,
  BedDouble,
  Activity,
  Stethoscope,
  Siren,
  Pill,
  ArrowRight,
  Compass,
  Phone,
} from "lucide-react";
import {
  hospitalConfig,
  primaryPhone,
  primaryPhoneHref,
} from "@/content/hospital";
import { Badge } from "@/components/shared/Badge";
import { ScrollReveal } from "@/components/shared/ScrollReveal";

const iconMap = {
  "heart-pulse": HeartPulse,
  "bed-double": BedDouble,
  activity: Activity,
  stethoscope: Stethoscope,
  siren: Siren,
  pill: Pill,
} as const;

export function HospitalFacilities() {
  const { infrastructure, externalDiagnostics } = hospitalConfig;

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="relative w-full py-12 sm:py-16 bg-white text-[#122421] border-y border-[#E5EFEA] overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Section Header */}
        <ScrollReveal
          direction="heading"
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="max-w-2xl">
            <Badge variant="mint" dot className="mb-2 sm:mb-3">
              HOSPITAL INFRASTRUCTURE
            </Badge>
            <h2
              id="facilities-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#122421] leading-snug py-0.5"
            >
              <span>Hospital Facilities &amp; </span>
              <span className="font-serif italic font-normal text-[#0A5C4F]">
                Patient Care
              </span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#2E4540] font-normal leading-relaxed">
              Verified on-site infrastructure at Janta Hospital supporting critical care, inpatient admission, post-operative recovery, outpatient consultations, and 24/7 emergency access.
            </p>
          </div>

          <Link
            href="/about#infrastructure"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A5C4F] hover:underline shrink-0"
          >
            <span>Explore Full Hospital Profile</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        {/* Compact 3x2 Facility Card Grid (Natural Content-Driven Heights) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-start">
          {infrastructure.map((fac, idx) => {
            const Icon = iconMap[fac.iconKey];
            const isUrgent = fac.id === "icu" || fac.id === "emergency-care";

            return (
              <ScrollReveal key={fac.id} direction="card" delay={idx * 40}>
                <article
                  className={`group relative rounded-2xl p-5 border transition-all card-hover-lift ${
                    isUrgent
                      ? "bg-[#FDFBFB] border-[#E6CDD0] hover:border-[#A63F45] shadow-2xs"
                      : "bg-[#FAFCFA] border-[#C5E1D5] hover:border-[#0A5C4F] shadow-2xs"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 ${
                        isUrgent
                          ? "bg-[#F9EDEE] text-[#A63F45] border-[#ECCDD0]"
                          : "bg-[#E8F5F1] text-[#0A5C4F] border-[#B7D8CA]"
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[#2E4540] text-[11px] font-medium border border-[#D2E6DC]">
                      On-Site Facility
                    </span>
                  </div>

                  <h3
                    className={`text-base sm:text-lg font-semibold leading-snug transition-colors ${
                      isUrgent
                        ? "text-[#122421] group-hover:text-[#A63F45]"
                        : "text-[#122421] group-hover:text-[#0A5C4F]"
                    }`}
                  >
                    <Link
                      href={fac.serviceHref}
                      className="hover:underline after:absolute after:inset-0 after:z-[15]"
                    >
                      {fac.name}
                    </Link>
                  </h3>

                  <p className="text-xs font-medium text-[#0A5C4F] mt-0.5">
                    {fac.hindiLabel}
                  </p>

                  <p className="text-xs sm:text-sm text-[#2E4540] font-normal leading-relaxed mt-2">
                    {fac.patientDescription}
                  </p>

                  <div className="mt-3.5 pt-3 border-t border-[#DCECE4] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#475B57] font-medium truncate">
                      {fac.availability}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold shrink-0 ${
                        isUrgent ? "text-[#A63F45]" : "text-[#0A5C4F]"
                      }`}
                    >
                      <span>Details</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* External Diagnostic Access Notice (Strict On-Site vs External Distinction) */}
        <ScrollReveal direction="card" delay={120}>
          <div className="mt-6 p-4 sm:px-5 rounded-2xl bg-[#F4FAF7] border border-[#CBE4DA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm text-[#2E4540]">
            <div className="flex items-start sm:items-center gap-2.5">
              <Compass
                className="w-4 h-4 text-[#0A5C4F] shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <span>
                <strong className="text-[#122421] font-semibold">
                  {externalDiagnostics.name} ({externalDiagnostics.distanceNote}):
                </strong>{" "}
                {externalDiagnostics.description}
              </span>
            </div>
            <a
              href={primaryPhoneHref}
              className="shrink-0 inline-flex items-center gap-1.5 font-semibold text-[#0A5C4F] hover:underline"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reception: {primaryPhone}</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
