export const FEEDBACK_LIMITS = {
  name: 80,
  project: 120,
  customRole: 80,
  highlight: 1000,
} as const;

export const ROLE_OTHER = "Other" as const;
export const ROLE_OPTIONS = [
  "CEO / Founder",
  "Co-Founder",
  "CTO",
  "COO",
  "Managing Director",
  "VP / Head of Department",
  "Product Manager",
  "Engineering Manager",
  "Project Manager",
  "Operations Manager",
  "Marketing Manager",
  "Design Lead",
  ROLE_OTHER,
] as const;

export const SATISFACTION_OPTIONS = ["Very happy", "Happy", "Neutral", "Unhappy", "Very unhappy"] as const;
export const REFERRAL_OPTIONS = ["Yes", "Maybe", "No"] as const;
export const MAY_PUBLISH_OPTIONS = ["Yes", "No"] as const;

export type FeedbackField =
  | keyof typeof FEEDBACK_LIMITS
  | "role"
  | "satisfaction"
  | "referral"
  | "mayPublish";
export type FeedbackErrors = Partial<Record<FeedbackField, string>>;

export type FeedbackState =
  | { status: "idle" | "success" | "unavailable" }
  | { status: "invalid"; errors: FeedbackErrors };
