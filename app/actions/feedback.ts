"use server";

import { parseSender } from "@/lib/brevo";
import {
  FEEDBACK_LIMITS,
  REFERRAL_OPTIONS,
  SATISFACTION_OPTIONS,
  type FeedbackErrors,
  type FeedbackField,
  type FeedbackState,
} from "@/lib/feedback";
import { SITE } from "@/lib/site";

export async function sendFeedback(
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  if (formData.getAll("_gotcha").some(Boolean)) return { status: "unavailable" };

  const read = (field: FeedbackField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim() : "";
  };
  const name = read("name");
  const project = read("project");
  const satisfaction = read("satisfaction");
  const referral = read("referral");
  const wentWell = read("wentWell");
  const couldImprove = read("couldImprove");
  const mayPublish = formData.get("mayPublish") === "yes";
  const errors: FeedbackErrors = {};

  const textFields = { name, project, wentWell, couldImprove };
  for (const field of Object.keys(textFields) as (keyof typeof textFields)[]) {
    const limit = FEEDBACK_LIMITS[field];
    if (textFields[field].length > limit) errors[field] = `Use ${limit} characters or fewer.`;
  }
  if (!name) errors.name = "Enter your name.";
  if (!SATISFACTION_OPTIONS.some((option) => option === satisfaction)) {
    errors.satisfaction = "Choose an overall rating.";
  }
  if (referral && !REFERRAL_OPTIONS.some((option) => option === referral)) {
    errors.referral = "Choose Yes, Maybe, or No.";
  }
  if (Object.keys(errors).length) return { status: "invalid", errors };

  const key = process.env.BREVO_API_KEY;
  if (!key) {
    console.error("[feedback] BREVO_API_KEY is missing");
    return { status: "unavailable" };
  }

  const sender = parseSender(process.env.CONTACT_FROM_EMAIL ?? SITE.email, "ROSMOX Website");
  const textContent = [
    `Permission to publish feedback on the ROSMOX website: ${mayPublish ? "Yes" : "No"}`,
    `Name: ${name}`,
    `Project / company: ${project || "Not provided"}`,
    `Overall experience: ${satisfaction}`,
    `Would refer us: ${referral || "Not answered"}`,
    "",
    "What went well?",
    wentWell || "Not answered",
    "",
    "What could be better?",
    couldImprove || "Not answered",
  ].join("\n");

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
