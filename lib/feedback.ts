export const FEEDBACK_LIMITS = {
  name: 80,
  project: 120,
  wentWell: 1000,
  couldImprove: 1000,
} as const;

export const SATISFACTION_OPTIONS = ["Very happy", "Happy", "Neutral", "Unhappy", "Very unhappy"] as const;
export const REFERRAL_OPTIONS = ["Yes", "Maybe", "No"] as const;

export type FeedbackField = keyof typeof FEEDBACK_LIMITS | "satisfaction" | "referral";
export type FeedbackErrors = Partial<Record<FeedbackField, string>>;

export type FeedbackState =
  | { status: "idle" | "success" | "unavailable" }
  | { status: "invalid"; errors: FeedbackErrors };
