"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, ComponentProps, ReactNode } from "react";

import { sendFeedback } from "@/app/actions/feedback";
import { IconCheck, IconChevronDown } from "@/components/icons";
import {
  FEEDBACK_LIMITS,
  MAY_PUBLISH_OPTIONS,
  REFERRAL_OPTIONS,
  ROLE_OPTIONS,
  ROLE_OTHER,
  SATISFACTION_OPTIONS,
  type FeedbackField,
  type FeedbackState,
} from "@/lib/feedback";
import { SITE } from "@/lib/site";

const INITIAL: FeedbackState = { status: "idle" };
const EMPTY_FIELDS: Record<FeedbackField, string> = {
  name: "",
  project: "",
  role: "",
  customRole: "",
  satisfaction: "",
  referral: "",
  highlight: "",
  mayPublish: "",
};
const CONTROL =
  "w-full rounded-sm border border-ink/35 bg-paper px-3 py-2 text-base placeholder:text-ink/60 aria-invalid:border-ink";

export default function FeedbackForm() {
  const [state, action, pending] = useActionState(sendFeedback, INITIAL);
  const [values, setValues] = useState(EMPTY_FIELDS);
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const customRoleRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errors = state.status === "invalid" ? state.errors : undefined;
  const isOtherRole = values.role === ROLE_OTHER;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "invalid") {
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      const target = invalid?.matches("input, select, textarea")
        ? invalid
        : invalid?.querySelector<HTMLElement>("input, select, textarea");
      target?.focus();
    }
  }, [state]);

  useEffect(() => {
    if (isOtherRole) customRoleRef.current?.focus();
  }, [isOtherRole]);

  function inputProps(name: FeedbackField) {
    return {
      id: `${id}-${name}`,
      name,
      value: values[name],
      onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { value } = event.currentTarget;
        setValues((current) => ({
          ...current,
          [name]: value,
          ...(name === "role" && value !== ROLE_OTHER ? { customRole: "" } : {}),
        }));
      },
      "aria-invalid": !!errors?.[name],
      "aria-describedby": errors?.[name] ? `${id}-${name}-error` : undefined,
    };
  }

  if (state.status === "success") {
    return (
      <div className="flex items-start gap-3">
        <IconCheck className="mt-1 size-5 shrink-0 text-primary-ink" />
        <div>
          <h2 ref={successRef} tabIndex={-1} className="font-display text-h3 font-semibold outline-none">
            Thank you for your feedback.
          </h2>
          <p className="mt-2 text-ink/70">Your response was sent to the ROSMOX team.</p>
        </div>
      </div>
    );
  }

  return (
    <form action={action} ref={formRef} onReset={(event) => event.preventDefault()}>
      <fieldset disabled={pending} className="grid min-w-0 gap-x-5 gap-y-4 sm:grid-cols-2">
        <legend className="mb-3 text-sm text-ink/70">* Required fields</legend>
        <div hidden>
          <label>
            Leave this field empty
            <input name="_gotcha" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        <Field id={`${id}-name`} label="Your name" error={errors?.name} required>
          <input {...inputProps("name")} required autoComplete="name" placeholder="Alex Morgan" maxLength={FEEDBACK_LIMITS.name} className={CONTROL} />
        </Field>
        <Field id={`${id}-project`} label="Project or company name" error={errors?.project}>
          <input {...inputProps("project")} placeholder="Northline Studio" maxLength={FEEDBACK_LIMITS.project} className={CONTROL} />
        </Field>
        <Field id={`${id}-role`} label="Role or designation" error={errors?.role} wide={!isOtherRole}>
          <FeedbackSelect {...inputProps("role")} prompt="Select your role" options={ROLE_OPTIONS} />
        </Field>
        {isOtherRole && (
          <Field id={`${id}-customRole`} label="Specify your role" error={errors?.customRole} required>
            <input
              ref={customRoleRef}
              {...inputProps("customRole")}
              required
              autoComplete="organization-title"
              placeholder="e.g. Head of Growth"
              maxLength={FEEDBACK_LIMITS.customRole}
              className={CONTROL}
            />
          </Field>
        )}
        <Field id={`${id}-satisfaction`} label="Overall, how was it?" error={errors?.satisfaction} required>
          <FeedbackSelect {...inputProps("satisfaction")} prompt="Select a rating" options={SATISFACTION_OPTIONS} required />
        </Field>
        <Field id={`${id}-referral`} label="Would you refer us?" error={errors?.referral}>
          <FeedbackSelect {...inputProps("referral")} prompt="Select an answer" options={REFERRAL_OPTIONS} />
        </Field>
        <Field id={`${id}-highlight`} label="What stood out to you?" error={errors?.highlight} wide>
          <textarea
            {...inputProps("highlight")}
            rows={3}
            placeholder="I appreciated…"
            maxLength={FEEDBACK_LIMITS.highlight}
            className={`${CONTROL} resize-y leading-5`}
          />
        </Field>

        <fieldset className="flex min-w-0 flex-col gap-2 sm:col-span-2">
          <legend id={`${id}-mayPublish-legend`} className="text-sm font-semibold">
            May ROSMOX publish your feedback on its website?<span aria-hidden="true"> *</span>
          </legend>
          <div
            role="radiogroup"
            aria-labelledby={`${id}-mayPublish-legend`}
            aria-invalid={!!errors?.mayPublish}
            aria-describedby={errors?.mayPublish ? `${id}-mayPublish-error` : undefined}
            className="flex flex-wrap gap-3"
          >
            {MAY_PUBLISH_OPTIONS.map((option) => (
              <label
                key={option}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3.5 py-2 text-sm transition-colors ${
                  values.mayPublish === option
                    ? "border-primary-ink bg-primary/10 font-medium text-ink"
                    : "border-ink/35 bg-paper text-ink/80 hover:border-ink/60"
                }`}
              >
                <input
                  type="radio"
                  name="mayPublish"
                  value={option}
                  checked={values.mayPublish === option}
                  onChange={(event) => {
                    const { value } = event.currentTarget;
                    setValues((current) => ({ ...current, mayPublish: value }));
                  }}
                  required
                  className="size-4 shrink-0 accent-primary-ink"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          {errors?.mayPublish && (
            <p id={`${id}-mayPublish-error`} className="text-sm">
              {errors.mayPublish}
            </p>
          )}
        </fieldset>

        {state.status === "unavailable" && (
          <p role="alert" className="text-sm sm:col-span-2">
            We couldn&apos;t send your feedback. Please try again or email{" "}
            <a className="text-primary-ink underline" href={`mailto:${SITE.successEmail}`}>
              {SITE.successEmail}
            </a>.
          </p>
        )}

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={pending}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-sm bg-primary-ink px-5 py-2 font-semibold text-paper disabled:opacity-70 sm:w-auto"
          >
            {pending ? "Sending…" : "Send feedback"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  wide,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`flex min-w-0 flex-col gap-1.5${wide ? " sm:col-span-2" : ""}`}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="text-sm">{error}</p>}
    </div>
  );
}

function FeedbackSelect({ options, prompt, ...props }: ComponentProps<"select"> & { options: readonly string[]; prompt: string }) {
  return (
    <div className="relative">
      <select {...props} className={`${CONTROL} appearance-none pr-9 ${props.value ? "text-ink" : "text-ink/60"}`}>
        <option value="">{prompt}</option>
        {options.map((option) => <option key={option} className="text-ink">{option}</option>)}
      </select>
      <IconChevronDown className="pointer-events-none absolute inset-y-0 right-3 my-auto size-4 text-ink/70" />
    </div>
  );
}
