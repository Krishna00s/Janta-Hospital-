export type FeedbackLanguage = "hi" | "hinglish" | "en";
export type FeedbackSentiment = "positive" | "neutral" | "mixed" | "constructive";
export type FeedbackSourceType = "genuine" | "synthetic";

export interface PatientFeedbackRecord {
  /** Zero-based dataset index for sequential internal testing (0-499) */
  index?: number;
  /** Unique stable identifier */
  id: string;
  /** Feedback statement text */
  text: string;
  /** Primary language */
  language: FeedbackLanguage;
  /** Associated feedback topic categories */
  categories: string[];
  /** Feedback sentiment classification */
  sentiment: FeedbackSentiment;
  /** Origin marker */
  sourceType: FeedbackSourceType;
  /** Publication review and consent approval status */
  isApproved: boolean;
  /** Optional consented public display moniker (no PII) */
  authorName?: string;
  /** Optional verified publication date ISO string */
  publishedAt?: string;
}

