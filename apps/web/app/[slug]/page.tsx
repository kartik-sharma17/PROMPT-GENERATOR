import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection, Footer, Navbar } from "@/@comp";
import { SITE_URL, getSeoPage, seoPages } from "@/data/seoPages";

// Only the slugs in seoPages are valid; any other unknown URL returns 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return seoPages.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};

  const url = `${SITE_URL}/${page.slug}`;

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    // Each page must declare its own canonical, otherwise it inherits the
    // homepage canonical from layout.tsx and Google may ignore the page.
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: page.title,
      description: page.description,
      siteName: "Clarix AI",
      locale: "en_IN",
      images: [
        {
          url: `${SITE_URL}/og-banner.png`,
          width: 1200,
          height: 630,
          alt: page.label,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [`${SITE_URL}/og-banner.png`],
    },
  };
}

const badgeStyle = {
  background: "hsl(var(--glass) / 60%)",
  border: "1px solid hsl(var(--glass-border) / 0.4)",
  color: "hsl(var(--theme-primary))",
} as const;

const iconBoxStyle = {
  background: "hsl(var(--glow) / 0.15)",
  color: "hsl(var(--theme-primary))",
  border: "1px solid hsl(var(--glow) / 0.25)",
} as const;

export default async function SeoLandingPage({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  const url = `${SITE_URL}/${page.slug}`;
  const related = page.related
    .map((s) => getSeoPage(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `Clarix AI – ${page.label}`,
      url,
      description: page.description,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    },
  ];

  return (
    <div className="bg-(--sec-bg) text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main>
        {/* ── Hero ── */}
        <section className="max-w-5xl mx-auto pt-28 pb-12 px-6 text-center">
          <div className="flex justify-center mb-6">
            <span
              className="breathing-glow inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
              style={badgeStyle}
            >
              <span
                className="inline-block w-1.5 h-1.5 rounded-full pulse-glow"
                style={{ background: "hsl(var(--theme-primary))" }}
              />
              {page.badge}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-5">
            {page.h1Lead}{" "}
            <span className="gradient-text-animated">{page.h1Accent}</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            {page.intro}
          </p>

          <Link
            href="/generate"
            className="shimmer neon-glow-box inline-block px-8 py-3 rounded-xl font-semibold text-sm text-black transition-all duration-300 hover:scale-[1.03] active:scale-95"
            style={{ background: "hsl(var(--theme-primary))" }}
          >
            Generate a prompt for free
          </Link>
        </section>

        {/* ── Before / After example ── */}
        <section className="max-w-5xl mx-auto py-12 px-6">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-3">
            See the difference
          </h2>
          <p className="text-center text-gray-400 mb-10">
            A one-line idea on the left, the prompt Clarix AI builds on the
            right.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-stretch">
            <div className="glass-card p-6 md:col-span-2 flex flex-col gap-3">
              <p
                className="text-xs font-semibold"
                style={{ color: "hsl(var(--theme-primary))" }}
              >
                Your idea
              </p>
              <p className="text-lg text-gray-200">&ldquo;{page.example.idea}&rdquo;</p>
            </div>

            <div className="glass-card neon-glow-box p-6 md:col-span-3 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <p
                  className="text-xs font-semibold"
                  style={{ color: "hsl(var(--theme-primary))" }}
                >
                  Prompt generated
                </p>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: "hsl(var(--glow) / 0.15)",
                    color: "hsl(var(--theme-primary))",
                  }}
                >
                  Ready to paste
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                {page.example.prompt}
              </p>
            </div>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="max-w-6xl mx-auto py-12 px-6">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
            Why use Clarix AI for{" "}
            <span className="gradient-text-animated">{page.label.replace(/ Generator$/, "")}</span>{" "}
            prompts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.benefits.map((b, i) => (
              <div
                key={b.title}
                className="glass-card glass-card-hover p-6 flex flex-col gap-3 relative overflow-hidden"
              >
                <div
                  className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none"
                  style={{ background: "hsl(var(--glow) / 0.08)" }}
                />
                <span
                  className="flex items-center justify-center w-9 h-9 rounded-xl text-sm font-bold"
                  style={iconBoxStyle}
                >
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{b.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="max-w-4xl mx-auto py-12 px-6">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
            How it works
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                t: "Describe your idea",
                d: "Type what you want in plain words. A single sentence is enough.",
              },
              {
                t: "Clarix builds the prompt",
                d: "Role, context, constraints and output format are added automatically.",
              },
              {
                t: "Copy and use it",
                d: "Paste the finished prompt into your AI tool and get a stronger first answer.",
              },
            ].map((s, i) => (
              <li key={s.t} className="glass-card p-6 flex flex-col gap-2">
                <span
                  className="text-3xl font-bold neon-glow"
                  style={{ color: "hsl(var(--theme-primary))" }}
                >
                  {i + 1}
                </span>
                <h3 className="font-semibold">{s.t}</h3>
                <p className="text-sm text-gray-400">{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Tips ── */}
        <section className="max-w-4xl mx-auto py-12 px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Tips for better results
          </h2>
          <ul className="flex flex-col gap-3">
            {page.tips.map((t) => (
              <li
                key={t}
                className="flex items-start gap-3 text-gray-300 text-base"
              >
                <span
                  className="shrink-0 text-xs mt-1.5"
                  style={{ color: "hsl(var(--theme-primary))" }}
                >
                  ✦
                </span>
                {t}
              </li>
            ))}
          </ul>
        </section>

        {/* ── FAQ ── */}
        <section className="max-w-3xl mx-auto py-12 px-6">
          <h2 className="text-center text-3xl md:text-4xl font-bold mb-10">
            Frequently asked questions
          </h2>
          <div className="flex flex-col gap-4">
            {page.faqs.map((f) => (
              <details key={f.q} className="glass-card p-5 group">
                <summary className="cursor-pointer font-semibold list-none flex items-center justify-between gap-4">
                  {f.q}
                  <span
                    className="text-lg transition-transform duration-300 group-open:rotate-45"
                    style={{ color: "hsl(var(--theme-primary))" }}
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="text-sm text-gray-400 leading-relaxed mt-3">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── Related generators (internal links) ── */}
        <section className="max-w-5xl mx-auto py-12 px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            More prompt generators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                className="glass-card glass-card-hover p-5 flex flex-col gap-1"
              >
                <span
                  className="font-semibold"
                  style={{ color: "hsl(var(--theme-primary))" }}
                >
                  {r.label}
                </span>
                <span className="text-sm text-gray-400 line-clamp-2">
                  {r.description}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  );
}