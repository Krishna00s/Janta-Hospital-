import ReactDOM from "react-dom";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/home/Hero";
import { EmergencyQuickHelp } from "@/components/home/EmergencyQuickHelp";
import { MedicalServices } from "@/components/home/MedicalServices";
import { HospitalFacilities } from "@/components/home/HospitalFacilities";
import { MeetOurDoctors } from "@/components/home/MeetOurDoctors";
import { AboutHospital } from "@/components/home/AboutHospital";
import { HospitalFAQ } from "@/components/home/HospitalFAQ";
import { LocationContact } from "@/components/home/LocationContact";
import { Footer } from "@/components/layout/Footer";
import { homepageSections } from "@/config/homepage";
import { getCanonicalUrl, siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    absolute: "Multispeciality Hospital in Lohardaga | Janta Hospital",
  },
  description:
    "Janta Hospital in Lohardaga provides 24/7 emergency care, ICU facilities, general OPD, inpatient care, surgical services and on-call specialist consultations.",
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
  openGraph: {
    title: "Multispeciality Hospital in Lohardaga | Janta Hospital",
    description:
      "Janta Hospital in Lohardaga provides 24/7 emergency care, ICU facilities, general OPD, inpatient care, surgical services and on-call specialist consultations.",
    url: getCanonicalUrl("/"),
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
    title: "Multispeciality Hospital in Lohardaga | Janta Hospital",
    description:
      "Janta Hospital in Lohardaga provides 24/7 emergency care, ICU facilities, general OPD, inpatient care, surgical services and on-call specialist consultations.",
    images: [siteConfig.defaultOgImage.url],
  },
};

export default function Home() {
  // Desktop Hero LCP Image Preload (>= 1024px)
  ReactDOM.preload("/images/janta-hospital-night-exterior.avif", {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
    media: "(min-width: 1024px)",
  });

  // Mobile Hero LCP Image Preload (< 1024px)
  ReactDOM.preload("/images/janta-hospital-night-exterior-mobile-sm.avif", {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
    media: "(max-width: 1023px)",
    imageSrcSet:
      "/images/janta-hospital-night-exterior-mobile-sm.avif 480w, /images/janta-hospital-night-exterior-mobile.avif 800w",
    imageSizes: "(max-width: 640px) calc(100vw - 32px), 800px",
  });

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        {homepageSections.hero && <Hero />}
        {homepageSections.emergencyHelp && <EmergencyQuickHelp />}
        {homepageSections.services && <MedicalServices />}
        {homepageSections.facilities && <HospitalFacilities />}
        {homepageSections.doctors && <MeetOurDoctors />}
        {homepageSections.aboutHospital && <AboutHospital />}
        {homepageSections.faqs && <HospitalFAQ />}
        {homepageSections.location && <LocationContact />}
      </main>
      <Footer />
    </div>
  );
}
