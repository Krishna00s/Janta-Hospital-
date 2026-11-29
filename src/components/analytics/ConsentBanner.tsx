"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import {
  getSavedConsentStatus,
  setAnalyticsConsent,
  CONSENT_EVENT_NAME,
} from "@/lib/analytics/gtag";

/**
 * ConsentBanner Component
 *
 * Clean, modern cookie and privacy notice banner in standard English.
 * - Non-intrusive floating card in the bottom corner.
 * - Does not block page interaction or shift layout (zero CLS).
 * - Clear English copy explaining privacy-conscious analytics.
 * - Single-click Accept All or Decline.
 */
export function ConsentBanner() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    // Check saved preference after hydration to avoid SSR mismatch
    const saved = getSavedConsentStatus();
    if (saved === null) {
      // Small graceful entrance delay
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 750);
      return () => clearTimeout(timer);
    }

    // Listen for consent resets from the Privacy Policy page
    const handleConsentChange = () => {
      const current = getSavedConsentStatus();
      if (current === null) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener(CONSENT_EVENT_NAME, handleConsentChange);
    return () => {
      window.removeEventListener(CONSENT_EVENT_NAME, handleConsentChange);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  const handleAccept = () => {
    setAnalyticsConsent("granted");
    setIsVisible(false);
  };

  const handleDecline = () => {
    setAnalyticsConsent("denied");
    setIsVisible(false);
  };

  return (
    <aside
      aria-label="Cookie & Privacy Notice"
      role="region"
      className="fixed bottom-4 inset-x-4 sm:bottom-6 sm:right-6 sm:left-auto sm:max-w-md z-50 animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-5 border border-gray-200/90 shadow-2xl text-gray-900 space-y-3.5">
        {/* Header & Icon */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-100">
              <Cookie className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-tight">
                Cookie & Privacy Notice
              </h3>
              <span className="text-[11px] text-gray-500 block">
                Janta Hospital, Lohardaga
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDecline}
            className="text-gray-400 hover:text-gray-600 p-1 -mr-1 -mt-1 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Close notice"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Narrative */}
        <p className="text-xs text-gray-600 leading-relaxed">
          We use cookies and privacy-conscious analytics to improve website performance and enhance your browsing experience. We do not use advertising cookies or collect personal health data. Read our{" "}
          <Link
            href="/privacy-policy"
            className="text-emerald-800 font-semibold underline underline-offset-2 hover:text-emerald-950 transition-colors"
          >
            Privacy Policy
          </Link>
          .
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#0A5C4F] text-white text-xs font-semibold hover:bg-[#07463C] transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C4F]"
          >
            Accept All
          </button>

          <button
            type="button"
            onClick={handleDecline}
            className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-white text-gray-700 text-xs font-medium hover:bg-gray-50 transition-colors border border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C4F]"
          >
            Decline
          </button>
        </div>
      </div>
    </aside>
  );
}
