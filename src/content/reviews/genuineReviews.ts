import { PatientFeedbackRecord } from "./types";

/**
 * Production Genuine Patient Reviews Dataset
 *
 * Strict policy:
 * - Only verified, consented, genuine patient testimonials are added here.
 * - In accordance with patient privacy regulations and hospital compliance,
 *   unverified submissions or synthetic entries are never included.
 * - When empty, the public /reviews route renders an elegant invitation
 *   linking to the official Google review platform.
 */
export const genuineReviews: PatientFeedbackRecord[] = [
  // Genuine, approved testimonials will be added here following verified patient consent.
];
