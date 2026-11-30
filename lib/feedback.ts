export const FEEDBACK_LIMITS = { comment: 1000, nameOrProject: 120 } as const;

export type FeedbackState =
  | { status: "idle" | "success" | "unavailable" }
  | { status: "invalid"; errors: Partial<Record<keyof typeof FEEDBACK_LIMITS, string>> };
