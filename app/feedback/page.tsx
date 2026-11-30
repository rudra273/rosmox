import type { Metadata } from "next";
import Link from "next/link";

import FeedbackForm from "@/components/FeedbackForm";
import { IconMail } from "@/components/icons";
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
    <section data-theme="light" className="bg-paper py-6 text-ink md:py-8">
      <div className="container-page">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-3 lg:gap-16">
          <div className="min-w-0 lg:col-span-2">
            <h1 className="font-display text-h3 font-semibold">Client feedback</h1>
            <p className="mt-2 text-base text-ink/70">
              Tell us about your experience working with ROSMOX.
            </p>
            <div className="mt-5">
              <FeedbackForm />
            </div>
            <Link href="/privacy" className="mt-4 inline-block text-sm text-ink/70 underline underline-offset-4">
              Privacy policy
            </Link>
          </div>
          <aside aria-labelledby="feedback-support">
            <h2 id="feedback-support" className="font-display text-lg font-semibold">
              Looking for support?
            </h2>
            <a href={`mailto:${SITE.successEmail}`} className="mt-2 inline-flex items-center gap-2 text-primary-ink">
              <IconMail className="size-4 shrink-0" />
              <span className="underline underline-offset-4">Email ROSMOX support</span>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
