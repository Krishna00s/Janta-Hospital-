"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  MessageSquare,
  Copy,
  Check,
  ExternalLink,
  Mic,
  Square,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/shared/BrandLogo";

const GOOGLE_REVIEW_URL = "https://g.page/r/CVIq-h0LaN_qEAE/review";

export function ReviewsClient() {
  const [feedbackText, setFeedbackText] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [copyError, setCopyError] = useState<boolean>(false);
  const [dbError, setDbError] = useState<string | null>(null);

  // In-flight request guards to protect against duplicate rapid clicks
  const isGeneratingRef = useRef<boolean>(false);
  const isCopyingRef = useRef<boolean>(false);
  const hasCopiedCurrentReviewRef = useRef<boolean>(false);

  // Voice recognition states
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceLang, setVoiceLang] = useState<"hi" | "en">("hi");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Stop listening helper
  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore errors during stop
      }
    }
    setIsListening(false);
  }, []);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, []);

  // Start speech recognition
  const startListening = useCallback(() => {
    setVoiceError(null);

    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice input is not supported in this browser. Please type directly."
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = voiceLang === "hi" ? "hi-IN" : "en-IN";
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceError(null);
      };

      recognition.onresult = (event: any) => {
        const results = event.results;
        if (!results || results.length === 0) return;
        const transcript = results[0][0]?.transcript;
        if (transcript) {
          setFeedbackText((prev) => {
            const trimmed = prev.trim();
            return trimmed ? `${trimmed} ${transcript.trim()}` : transcript.trim();
          });
          hasCopiedCurrentReviewRef.current = false;
          if (copied) setCopied(false);
          if (copyError) setCopyError(false);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        if (
          event.error === "not-allowed" ||
          event.error === "service-not-allowed"
        ) {
          setVoiceError(
            "Microphone permission was denied. Please allow access or type directly."
          );
        } else if (event.error === "no-speech") {
          // Quietly finish if no speech was detected
        } else {
          setVoiceError("Voice input was interrupted. Please type or tap mic to retry.");
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setVoiceError("Unable to access microphone. Please type directly.");
    }
  }, [voiceLang, copied, copyError]);

  // Toggle listening button
  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // Language switch handler
  const handleLanguageChange = (newLang: "hi" | "en") => {
    if (isListening) {
      stopListening();
    }
    setVoiceLang(newLang);
    setVoiceError(null);
  };

  // -----------------------------------------------------------------
  // Generate Review: D1 as sole source of shared state
  // -----------------------------------------------------------------
  const handleGenerateReview = async () => {
    // Protection against duplicate / rapid concurrent API calls
    if (isGeneratingRef.current) return;
    isGeneratingRef.current = true;
    setIsGenerating(true);
    setDbError(null);
    setCopyError(false);
    if (copied) setCopied(false);

    try {
      const res = await fetch("/api/review", {
        method: "GET",
        headers: {
          "Cache-Control": "no-cache",
        },
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data && data.success && data.review) {
        setFeedbackText(data.review);
        // Reset copy flag for this freshly generated review
        hasCopiedCurrentReviewRef.current = false;
      } else {
        const errorMsg =
          data?.message ||
          "Review suggestions are temporarily unavailable from the server. You can write your feedback or use voice typing.";
        setDbError(errorMsg);
      }
    } catch {
      setDbError(
        "Unable to connect to the review server. Please check your connection or type directly."
      );
    } finally {
      setIsGenerating(false);
      isGeneratingRef.current = false;
    }
  };

  // -----------------------------------------------------------------
  // Copy Feedback: Copies exact text & atomically increments sequence in D1
  // -----------------------------------------------------------------
  const handleCopyFeedback = async () => {
    const textToCopy = feedbackText;
    if (!textToCopy || !textToCopy.trim()) return;

    // Protection against duplicate copy in-flight requests
    if (isCopyingRef.current) return;
    isCopyingRef.current = true;

    try {
      // 1. Advance D1 counter atomically (once per generated review session)
      if (!hasCopiedCurrentReviewRef.current) {
        hasCopiedCurrentReviewRef.current = true;
        fetch("/api/review", { method: "POST" })
          .then((res) => {
            if (!res.ok) {
              // Reset if request failed so visitor can re-advance on next copy
              hasCopiedCurrentReviewRef.current = false;
            }
          })
          .catch(() => {
            hasCopiedCurrentReviewRef.current = false;
          });
      }

      // 2. Perform verified clipboard copy
      if (
        typeof navigator !== "undefined" &&
        navigator.clipboard &&
        navigator.clipboard.writeText
      ) {
        await navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setCopyError(false);
        setTimeout(() => setCopied(false), 3000);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        const successful = document.execCommand("copy");
        document.body.removeChild(textarea);

        if (successful) {
          setCopied(true);
          setCopyError(false);
          setTimeout(() => setCopied(false), 3000);
        } else {
          setCopied(false);
          setCopyError(true);
        }
      }
    } catch {
      setCopied(false);
      setCopyError(true);
    } finally {
      isCopyingRef.current = false;
    }
  };

  const isTextEmpty = !feedbackText.trim();

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-4 sm:py-8">
      {/* Primary Feedback Card */}
      <div className="bg-white rounded-3xl border border-[#B7D8CA] p-4 sm:p-6 shadow-sm">
        {/* Hospital Branding */}
        <div className="flex items-center gap-2.5 mb-2.5">
          <BrandLogo variant="symbol" width={32} height={32} className="w-8 h-8" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#0A5C4F]">
            Janta Hospital Lohardaga
          </span>
        </div>

        {/* Compact Heading & Hindi Subheading */}
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#122421]">
          Share Your Experience
        </h1>
        <p className="font-serif italic text-sm sm:text-base text-[#0A5C4F] mt-0.5">
          आपका अनुभव हमारे लिए खास है।
        </p>

        {/* Editable Feedback Area with Generate & Voice Controls */}
        <div className="mt-3.5 relative rounded-2xl border-2 border-[#96C7B4] bg-[#FAFCFA] p-3 focus-within:border-[#0A5C4F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#0A5C4F]/20 transition-all">
          <label htmlFor="patient-feedback-input" className="sr-only">
            Your Feedback
          </label>
          <textarea
            id="patient-feedback-input"
            rows={4}
            value={feedbackText}
            onChange={(e) => {
              setFeedbackText(e.target.value);
              hasCopiedCurrentReviewRef.current = false;
              if (copied) setCopied(false);
              if (copyError) setCopyError(false);
            }}
            placeholder={
              voiceLang === "hi"
                ? "यहाँ अपना अनुभव लिखें, बोलें या 'Generate' बटन दबाएं..."
                : "Type your experience, tap the mic to speak, or tap 'Generate'..."
            }
            className="w-full bg-transparent text-[#122421] text-sm sm:text-base leading-relaxed placeholder:text-[#38534C] outline-none resize-none min-h-[90px] max-h-[170px]"
          />

          {/* In-Box Toolbar */}
          <div className="flex items-center justify-between pt-2 border-t border-[#DDECE4] mt-1 gap-2">
            {/* Left: Generate Action Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleGenerateReview}
                disabled={isGenerating}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0A5C4F] text-white hover:bg-[#07463C] active:scale-95 text-xs font-semibold shadow-xs transition-all min-h-[40px] disabled:bg-[#689389] disabled:cursor-not-allowed"
                aria-label="Generate suggested review"
              >
                <Sparkles
                  className={`w-3.5 h-3.5 text-emerald-200 ${
                    isGenerating ? "animate-spin" : ""
                  }`}
                  aria-hidden="true"
                />
                <span>{isGenerating ? "Generating..." : "Generate"}</span>
              </button>

              {isListening && (
                <span className="inline-flex items-center gap-1.5 font-medium text-red-600 animate-pulse text-xs">
                  <span className="w-2 h-2 rounded-full bg-red-600" />
                  Listening...
                </span>
              )}
            </div>

            {/* Right: Language Toggle & Microphone Button */}
            <div className="flex items-center gap-1.5 shrink-0">
              {/* Language Switch */}
              <div className="inline-flex items-center bg-[#EAF5F0] p-0.5 rounded-lg border border-[#B7D8CA] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => handleLanguageChange("hi")}
                  className={`px-2 py-1 rounded-md text-[11px] transition-all min-h-[36px] min-w-[32px] ${
                    voiceLang === "hi"
                      ? "bg-[#0A5C4F] text-white shadow-xs"
                      : "text-[#3D5550] hover:text-[#0A5C4F]"
                  }`}
                  aria-label="Set voice language to Hindi"
                >
                  HI
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageChange("en")}
                  className={`px-2 py-1 rounded-md text-[11px] transition-all min-h-[36px] min-w-[32px] ${
                    voiceLang === "en"
                      ? "bg-[#0A5C4F] text-white shadow-xs"
                      : "text-[#3D5550] hover:text-[#0A5C4F]"
                  }`}
                  aria-label="Set voice language to English"
                >
                  EN
                </button>
              </div>

              {/* Mic Action - Standard 44x44px touch-target */}
              <button
                type="button"
                onClick={toggleListening}
                aria-label={isListening ? "Stop voice recording" : "Start voice recording"}
                className={`w-11 h-11 min-w-[44px] min-h-[44px] rounded-xl transition-all flex items-center justify-center ${
                  isListening
                    ? "bg-red-600 text-white shadow-sm ring-2 ring-red-400/40 animate-pulse"
                    : "bg-[#E8F5F1] text-[#0A5C4F] hover:bg-[#D5ECE1] active:scale-95 border border-[#A8D3C1]"
                }`}
              >
                {isListening ? (
                  <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                ) : (
                  <Mic className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Database Availability Error Notice */}
        {dbError && (
          <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{dbError}</span>
          </div>
        )}

        {/* Microphone / Voice Error Notice if blocked */}
        {voiceError && (
          <div className="mt-2.5 p-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>{voiceError}</span>
          </div>
        )}

        {/* Copy Failure Alert */}
        {copyError && (
          <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
            <span>Clipboard blocked by browser. Please select and copy text manually.</span>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {/* Action 1: Copy Feedback */}
          <button
            type="button"
            onClick={handleCopyFeedback}
            disabled={isTextEmpty}
            className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm min-h-[44px] transition-all ${
              isTextEmpty
                ? "bg-[#E6EFEA] text-[#869F98] cursor-not-allowed border border-[#D5E3DC]"
                : copied
                ? "bg-[#07463C] text-white border border-[#07463C]"
                : "bg-[#0A5C4F] text-white hover:bg-[#07463C] active:scale-[0.99] border border-[#0A5C4F] shadow-xs"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-200" aria-hidden="true" />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-emerald-200" aria-hidden="true" />
                <span>Copy Feedback</span>
              </>
            )}
          </button>

          {/* Action 2: Open Google Reviews */}
          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-[#0A5C4F] hover:bg-[#EAF6F1] active:scale-[0.99] border-2 border-[#0A5C4F] font-bold text-sm min-h-[44px] transition-all shadow-xs"
          >
            <MessageSquare className="w-4 h-4 text-[#0A5C4F]" aria-hidden="true" />
            <span>Open Google Reviews</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#0A5C4F]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
