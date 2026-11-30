import type { Metadata } from "next";
import Link from "next/link";

import FeedbackForm from "@/components/FeedbackForm";
import { SITE } from "@/lib/site";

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
    <section data-theme="light" className="bg-paper py-8 text-ink md:py-12">
      <div className="container-page">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-3 lg:gap-16">
          <div className="min-w-0 lg:col-span-2">
            <h1 className="font-display text-display font-semibold">Client feedback</h1>
            <p className="mt-3 text-base leading-relaxed text-ink/70">
              Tell us about your experience working with ROSMOX.
            </p>
            <div className="mt-8">
              <FeedbackForm />
            </div>
            <Link href="/privacy" className="mt-6 inline-block text-sm text-ink/70 underline underline-offset-4">
              Privacy policy
            </Link>
          </div>
          <aside aria-labelledby="feedback-support">
            <h2 id="feedback-support" className="font-display text-h3 font-semibold">
              Looking for support?
            </h2>
            <a href={`mailto:${SITE.successEmail}`} className="mt-2 inline-block text-primary-ink underline underline-offset-4">
              Email ROSMOX support
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
