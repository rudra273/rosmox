import type { Metadata } from "next";

import FeedbackForm from "@/components/FeedbackForm";
import { cssDelay } from "@/lib/motion";

const DESCRIPTION = "Share a few words about your experience working with ROSMOX.";

export const metadata: Metadata = {
  title: "Client feedback",
  description: DESCRIPTION,
  robots: { index: false },
  openGraph: { url: "/feedback", title: "Client feedback — ROSMOX", description: DESCRIPTION },
  twitter: { title: "Client feedback — ROSMOX", description: DESCRIPTION },
};

export default function FeedbackPage() {
  return (
    <section data-theme="light" className="section-y bg-paper-2 text-ink">
      <div className="container-page">
        <div className="mx-auto max-w-2xl pt-8 md:pt-4">
          <h1 className="reveal-rise font-display text-display font-semibold">
            How was working with us?
          </h1>
          <p className="reveal-rise mt-4 text-lead text-ink/70" style={cssDelay(80)}>
            Tell us what went well or what we could have done better. A few words are enough.
          </p>
          <div className="mt-8 rounded-lg border border-ink/10 bg-paper p-6 md:p-8">
            <FeedbackForm />
          </div>
        </div>
      </div>
    </section>
  );
}
