import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { brandConfig } from "@/config/brand";
import { getInsightBySlug, insightsArticles } from "@/data/insights";
import { formatReadingTime } from "@/lib/utils";
import { ShareArticleActions } from "@/components/ShareArticleActions";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export function generateStaticParams() {
  return insightsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      publishedTime: article.publishedAt,
      title: article.title,
      description: article.excerpt,
      url: `${brandConfig.siteUrl}/insights/${article.slug}`,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const articleUrl = `${brandConfig.siteUrl}/insights/${article.slug}`;
  const relatedArticles = article.relatedSlugs
    .map((s) => getInsightBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: `${brandConfig.legalName} — ${article.author.name}`,
    },
    publisher: {
      "@type": "Organization",
      name: brandConfig.legalName,
      url: brandConfig.siteUrl,
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article>
        <header className="relative border-b border-line bg-canvas bg-hero-glow pb-16 pt-14 text-slate-ink sm:pb-20 sm:pt-16">
          <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-muted hover:text-emerald-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Insights</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-4 text-xs">
              <span className="rounded-md border border-emerald-brand/25 bg-elevated px-3 py-1 font-mono font-semibold uppercase tracking-wider text-emerald-deep">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-muted">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatReadingTime(article.readingTimeMinutes)}
              </span>
              <time
                dateTime={article.publishedAt}
                className="font-mono text-muted"
              >
                {article.publishedAt}
              </time>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-slate-ink sm:text-5xl">
              {article.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-8 border-t border-line pt-5 text-sm">
              <p className="font-semibold text-slate-ink">
                {article.author.name}
              </p>
              <p className="text-xs text-muted">{article.author.role}</p>
            </div>
          </div>
        </header>

        <div className="bg-surface py-16 text-slate-ink sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10 rounded-2xl border border-line bg-white p-7 shadow-xs sm:p-12">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-2xl font-bold text-slate-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-muted">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 border-l-2 border-emerald-brand pl-5 text-sm leading-relaxed text-slate-ink">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              <div className="border-t border-line pt-6">
                <ShareArticleActions title={article.title} url={articleUrl} />
              </div>
            </div>

            {relatedArticles.length > 0 && (
              <div className="mt-14">
                <h2 className="font-display text-2xl font-bold text-slate-ink">
                  Related Articles
                </h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/insights/${rel.slug}`}
                      className="group rounded-2xl border border-line bg-white p-6 shadow-xs transition-colors hover:border-emerald-brand"
                    >
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-brand">
                        {rel.category} &bull;{" "}
                        {formatReadingTime(rel.readingTimeMinutes)}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-bold text-slate-ink group-hover:text-emerald-brand">
                        {rel.title}
                      </h3>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-ink">
                        Read Article
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>

      <FinalCtaSection />
    </>
  );
}
