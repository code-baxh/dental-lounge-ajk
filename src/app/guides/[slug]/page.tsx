import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Clock, MessageCircle, Phone } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import FAQ from "@/components/FAQ";
import JsonLd from "@/components/JsonLd";
import { Button } from "@/components/ui/button";
import { GUIDES, getGuide, headingId, relatedGuides, type GuideBlock } from "@/lib/guides";
import { getService } from "@/lib/services";
import { BUSINESS, OPEN_GRAPH_BASE, PRACTITIONER, SITE_URL, TEL_HREF } from "@/lib/site";
import { breadcrumbSchema, faqSchema, graph, guideSchema } from "@/lib/schema";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: { absolute: guide.metaTitle },
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      ...OPEN_GRAPH_BASE,
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `${SITE_URL}/guides/${guide.slug}`,
      type: "article",
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      authors: [`${SITE_URL}/about`],
    },
  };
}

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "h2":
      return (
        // scroll-mt clears the fixed 80px header when a contents link jumps here.
        <h2
          id={headingId(block.text)}
          className="mb-4 mt-12 scroll-mt-28 font-display text-2xl font-bold text-foreground md:text-3xl"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 className="mb-3 mt-8 font-display text-xl font-semibold text-foreground">
          {block.text}
        </h3>
      );
    case "p":
      return <p className="mb-4 leading-relaxed text-muted-foreground">{block.text}</p>;
    case "ul":
      return (
        <ul className="mb-6 ml-5 list-disc space-y-2">
          {block.items.map((i) => (
            <li key={i} className="leading-relaxed text-muted-foreground">
              {i}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="mb-6 ml-5 list-decimal space-y-2">
          {block.items.map((i) => (
            <li key={i} className="leading-relaxed text-muted-foreground">
              {i}
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <aside className="my-8 rounded-2xl border-2 border-primary/30 bg-secondary/50 p-6">
          <p className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <AlertTriangle className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            {block.title}
          </p>
          <p className="leading-relaxed text-muted-foreground">{block.text}</p>
        </aside>
      );
    case "table":
      return (
        <figure className="my-8">
          {/* Wide tables scroll inside their own container rather than
              pushing the page body sideways on mobile.

              tabIndex + role make that scroll region reachable by keyboard —
              without them a keyboard-only user cannot scroll the table at all
              and simply never sees the right-hand columns (WCAG 2.1.1). */}
          <div
            className="overflow-x-auto rounded-2xl border border-border"
            tabIndex={0}
            role="region"
            aria-label={block.caption ?? "Price table, scrollable horizontally"}
          >
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead className="bg-secondary/60">
                <tr>
                  {block.head.map((h) => (
                    <th key={h} className="whitespace-nowrap p-4 font-semibold text-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {block.rows.map((row) => (
                  <tr key={row[0]} className="align-top">
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={
                          i === 0
                            ? "p-4 font-medium text-foreground"
                            : "p-4 text-muted-foreground"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-xs text-muted-foreground">{block.caption}</figcaption>
          )}
        </figure>
      );
    case "links":
      return (
        <nav aria-label={block.title} className="my-8 rounded-2xl border border-border bg-card p-6">
          <p className="mb-3 font-display text-lg font-bold text-foreground">{block.title}</p>
          <ul className="space-y-3">
            {block.items.map((item) => (
              <li key={item.href} className="leading-relaxed">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-2 hover:decoration-2"
                >
                  {item.label}
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
                </Link>
                {item.note && <span className="block text-sm text-muted-foreground">{item.note}</span>}
              </li>
            ))}
          </ul>
        </nav>
      );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const trail = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ];

  const related = guide.relatedServices.map(getService).filter(Boolean);
  const url = `${SITE_URL}/guides/${guide.slug}`;
  const sections = guide.blocks.flatMap((b) => (b.type === "h2" ? [b.text] : []));
  const readNext = relatedGuides(guide);
  // Most of this audience shares health information through family WhatsApp
  // groups; a pre-filled share link meets them there.
  const shareHref = `https://wa.me/?text=${encodeURIComponent(`${guide.title} — ${url}`)}`;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <JsonLd
        data={graph(
          ...guideSchema(guide),
          faqSchema(guide.faqs),
          breadcrumbSchema(trail),
        )}
      />

      <main id="main" className="flex-1">
        <Breadcrumbs trail={trail} />

        <article className="bg-background py-10">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <h1 className="mb-4 text-balance font-display text-3xl font-bold leading-tight text-foreground md:text-4xl">
                {guide.h1}
              </h1>

              {/* Visible authorship and dates — the "Who" and freshness
                  signals Google's helpful-content guidance asks for on YMYL. */}
              <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-border pb-6 text-sm text-muted-foreground">
                <span>
                  Reviewed by{" "}
                  <Link href="/about" className="font-medium text-primary underline underline-offset-2 hover:decoration-2">
                    {PRACTITIONER.name}
                  </Link>
                  {`, ${PRACTITIONER.postNominals}`}
                </span>
                <span>
                  Updated{" "}
                  <time dateTime={guide.dateModified}>
                    {new Date(guide.dateModified).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                  {guide.readingMinutes} min read
                </span>
              </div>

              <p className="mb-8 text-lg leading-relaxed text-foreground">{guide.excerpt}</p>

              {/* Contents: lets a reader jump to the part they came for, and
                  the anchors are what Google uses for "Jump to" links. */}
              {sections.length >= 3 && (
                <nav
                  aria-labelledby="guide-contents"
                  className="mb-10 rounded-2xl border border-border bg-card p-6"
                >
                  <p id="guide-contents" className="mb-3 font-display text-lg font-bold text-foreground">
                    In this guide
                  </p>
                  <ol className="ml-5 list-decimal space-y-2 text-sm marker:text-muted-foreground">
                    {sections.map((text) => (
                      <li key={text}>
                        <a
                          href={`#${headingId(text)}`}
                          className="text-primary underline-offset-2 hover:underline"
                        >
                          {text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {guide.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}

              <aside className="mt-12 rounded-2xl border border-border bg-secondary/40 p-6">
                <p className="mb-2 font-display text-lg font-bold text-foreground">
                  General information, not a diagnosis
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  This guide is general dental health information and cannot replace an
                  examination. See our{" "}
                  <Link href="/terms" className="text-primary underline underline-offset-2 hover:decoration-2">
                    medical disclaimer
                  </Link>
                  . For advice about your own teeth, book an appointment at The Dental Lounge,{" "}
                  {BUSINESS.street}, {BUSINESS.locality}. Open {BUSINESS.openingHours.human}.
                </p>
              </aside>

              <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                  Know someone who needs this? Send it to them.
                </p>
                <a
                  href={shareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-location="guide_share"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#0A2E1F] transition-colors hover:bg-[#25D366]/90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Share on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>

        <FAQ faqs={guide.faqs} heading="Common questions" />

        {related.length > 0 && (
          <section className="bg-background py-14">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-3xl">
                <h2 className="mb-6 font-display text-2xl font-bold text-foreground">
                  Related treatments in Mirpur
                </h2>
                <div className={`grid gap-4 ${related.length === 4 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
                  {related.map((r) => (
                    <Link
                      key={r!.slug}
                      href={`/services/${r!.slug}`}
                      className="group rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                    >
                      <h3 className="font-display font-semibold text-foreground transition-colors group-hover:text-primary">
                        {r!.name}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {readNext.length > 0 && (
          <section className="border-t border-border bg-secondary/30 py-14" aria-labelledby="read-next">
            <div className="container mx-auto px-4">
              <div className="mx-auto max-w-3xl">
                <h2 id="read-next" className="mb-6 font-display text-2xl font-bold text-foreground">
                  More guides
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {readNext.map((g) => (
                    <Link
                      key={g.slug}
                      href={`/guides/${g.slug}`}
                      className="group flex flex-col rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
                    >
                      <h3 className="mb-2 font-display font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {g.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-xs text-muted-foreground">
                        {g.readingMinutes} min read
                        <ArrowRight className="h-3 w-3" aria-hidden />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="bg-brand py-14 text-brand-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 font-display text-2xl font-bold md:text-3xl">
              Questions about your own teeth?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-brand-foreground/80">
              Book an examination at Fazal Chowk, New Mirpur City. Open{" "}
              {BUSINESS.openingHours.human}.
            </p>
            <Button asChild size="lg" variant="secondary">
              <a href={TEL_HREF}>
                <Phone className="mr-2 h-4 w-4" />
                {BUSINESS.phoneIntlDisplay}
              </a>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
