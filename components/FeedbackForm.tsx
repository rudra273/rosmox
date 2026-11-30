"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";

import { sendFeedback } from "@/app/actions/feedback";
import { FEEDBACK_LIMITS, type FeedbackState } from "@/lib/feedback";
import { SITE } from "@/lib/site";

const INITIAL: FeedbackState = { status: "idle" };
const CONTROL = "w-full rounded-sm border border-ink/45 bg-paper px-4 py-3 text-base";

export default function FeedbackForm() {
  const [state, action, pending] = useActionState(sendFeedback, INITIAL);
  const [comment, setComment] = useState("");
  const [nameOrProject, setNameOrProject] = useState("");
  const id = useId();
  const commentRef = useRef<HTMLTextAreaElement>(null);
  const nameOrProjectRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errors = state.status === "invalid" ? state.errors : undefined;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "invalid") {
      const firstInvalidField = state.errors.comment ? commentRef : nameOrProjectRef;
      firstInvalidField.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="py-4">
        <h2 ref={successRef} tabIndex={-1} className="font-display text-h3 font-semibold">
          Thank you for your feedback.
        </h2>
        <p className="mt-3 text-base text-ink/70">Your message was sent to the ROSMOX team.</p>
      </div>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-6">
      <div hidden>
        <label>
          Leave this field empty
          <input name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-comment`} className="font-semibold">Your feedback</label>
        <textarea
          ref={commentRef}
          id={`${id}-comment`}
          name="comment"
          rows={5}
          required
          maxLength={FEEDBACK_LIMITS.comment}
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          readOnly={pending}
          aria-invalid={!!errors?.comment}
          aria-describedby={errors?.comment ? `${id}-comment-error` : undefined}
          className={`${CONTROL} resize-y`}
        />
        {errors?.comment && <p id={`${id}-comment-error`} className="text-sm">{errors.comment}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-name`} className="font-semibold">
          Name or project <span className="font-normal text-ink/65">(optional)</span>
        </label>
        <input
          ref={nameOrProjectRef}
          id={`${id}-name`}
          name="nameOrProject"
          maxLength={FEEDBACK_LIMITS.nameOrProject}
          value={nameOrProject}
          onChange={(event) => setNameOrProject(event.target.value)}
          readOnly={pending}
          aria-invalid={!!errors?.nameOrProject}
          aria-describedby={errors?.nameOrProject ? `${id}-name-error` : undefined}
          className={CONTROL}
        />
        {errors?.nameOrProject && (
          <p id={`${id}-name-error`} className="text-sm">{errors.nameOrProject}</p>
        )}
      </div>

      {state.status === "unavailable" && (
        <p role="alert" className="rounded-sm border border-ink/15 bg-paper-2 px-4 py-3 text-sm">
          We couldn&apos;t send your feedback. Please try again or email{" "}
          <a className="text-primary-ink underline" href={`mailto:${SITE.successEmail}`}>
            {SITE.successEmail}
          </a>.
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-fx btn-fx-on-primary inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 font-semibold text-ink disabled:opacity-70 sm:self-start"
      >
        {pending ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
