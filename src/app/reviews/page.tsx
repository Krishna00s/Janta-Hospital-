import { Metadata } from "next";
import { getCanonicalUrl } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ReviewsClient } from "./ReviewsClient";

export const metadata: Metadata = {
  title: "Share Your Experience | Janta Hospital Lohardaga",
  description:
    "QR-based patient feedback and Google review utility for Janta Hospital in Powergunj, Lohardaga.",
  alternates: {
    canonical: getCanonicalUrl("/reviews"),
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ReviewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFCFA]">
      <Header />
      <main className="flex-1 w-full">
        <ReviewsClient />
      </main>
      <Footer />
    </div>
  );
}
