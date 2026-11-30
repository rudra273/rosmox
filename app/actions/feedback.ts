"use server";

import { parseSender } from "@/lib/brevo";
import { FEEDBACK_LIMITS, type FeedbackState } from "@/lib/feedback";
import { SITE } from "@/lib/site";

export async function sendFeedback(
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  if (formData.getAll("_gotcha").some(Boolean)) return { status: "unavailable" };

  const rawComment = formData.get("comment");
  const rawNameOrProject = formData.get("nameOrProject");
  const comment = typeof rawComment === "string" ? rawComment.trim() : "";
  const nameOrProject = typeof rawNameOrProject === "string" ? rawNameOrProject.trim() : "";
  const errors: Partial<Record<keyof typeof FEEDBACK_LIMITS, string>> = {};

  if (!comment) errors.comment = "Enter your feedback.";
  else if (comment.length > FEEDBACK_LIMITS.comment) {
    errors.comment = `Use ${FEEDBACK_LIMITS.comment} characters or fewer.`;
  }
  if (nameOrProject.length > FEEDBACK_LIMITS.nameOrProject) {
    errors.nameOrProject = `Use ${FEEDBACK_LIMITS.nameOrProject} characters or fewer.`;
  }
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    console.error("[feedback] BREVO_API_KEY is missing");
    return { status: "unavailable" };
  }

  const sender = parseSender(process.env.CONTACT_FROM_EMAIL ?? SITE.email, "ROSMOX Website");
  const textContent = nameOrProject ? `Name or project: ${nameOrProject}\n\n${comment}` : comment;

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-key": key,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        sender,
        to: [{ email: SITE.successEmail }],
        subject: "New client feedback",
        textContent,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (response.ok) return { status: "success" };
    console.error("[feedback] Brevo rejected the email", { status: response.status });
  } catch (error) {
    console.error("[feedback] Brevo request failed", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
  }

  return { status: "unavailable" };
}
