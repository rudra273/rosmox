import Link from "next/link";

import { IconArrowRight } from "@/components/icons";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import RevealText from "@/components/ui/RevealText";
import { BLOG_POSTS } from "@/lib/blog";
import { STAGGER } from "@/lib/motion";

/* ──────────────────────────────────────────────────────────
   InsightsPreview — real industry and engineering articles
   from lib/blog.ts on pure white with tinted cards.
   ────────────────────────────────────────────────────────── */

export default function InsightsPreview() {
  return (
    <section
      id="insights"
      data-theme="light"
      className="section-y scroll-mt-16 border-t border-ink/10 bg-paper text-ink"
    >
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow tone="light">Insights</Eyebrow>
            </Reveal>
            <RevealText
              text="Perspectives on operations and practical AI."
              className="mt-4 max-w-2xl font-display text-h2 font-semibold text-ink"
            />
          </div>
          <Reveal delay={0.08} className="lg:col-span-5 lg:flex lg:justify-end">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink hover:text-ink"
            >
              View all articles
              <IconArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post, i) => (
            <Reveal as="li" key={post.slug} delay={i * STAGGER}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col justify-between rounded-lg border border-ink/10 bg-paper-2 p-6 transition-colors duration-150 hover:border-ink/20 hover:bg-paper-3/60 md:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-label text-ink/55">
                    <span className="text-primary-ink">{post.n}</span>
                    <span aria-hidden>·</span>
                    <span>{post.publishedLabel.toUpperCase()}</span>
                    <span aria-hidden>·</span>
                    <span>{post.readingTime.toUpperCase()}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-ink group-hover:text-primary-ink md:text-2xl">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">
                    {post.desc}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-ink">
                  Read article
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
