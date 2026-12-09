import React from "react";
import Link from "next/link";
import ContactLink from "@/components/contact/ContactLink";
import type { BlogPost } from "@/lib/blog";
import { BLOG_POSTS } from "@/lib/blog";
import { BUSINESS, getFullAddressLine, getMapsUrl } from "@/lib/business";
import { getSiteUrl } from "@/lib/site";

type BlogPostLayoutProps = {
  post: BlogPost;
  children: React.ReactNode;
};

export default function BlogPostLayout({ post, children }: BlogPostLayoutProps) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.datePublished,
    dateModified: post.dateModified,
    inLanguage: "nl-NL",
    mainEntityOfPage: url,
    author: {
      "@type": "Person",
      name: BUSINESS.trainerName,
      url: `${siteUrl}/over-ons`,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: siteUrl,
      logo: `${siteUrl}/logo.webp`,
    },
    about: post.keywords.map((name) => ({ "@type": "Thing", name })),
    keywords: post.keywords.join(", "),
  };

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main style={{ backgroundColor: "#ffffff", color: "#1a1a1b", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">
            <Link href="/blog" className="text-link">
              Blog
            </Link>
          </p>
          <h1 className="heading-3 text-fade">{post.title}</h1>
          <p className="body-2 muted measure">{post.lead}</p>
          <p className="caption-2 muted" style={{ marginTop: 16 }}>
            Door {BUSINESS.trainerName} · bijgewerkt{" "}
            {new Date(post.dateModified).toLocaleDateString("nl-NL", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </header>

      <article className="prose">
        {children}

        <aside style={{ marginTop: 64 }}>
          <h2>Klaar om te starten in Venlo of Velden?</h2>
          <p>
            Locatie:{" "}
            <a href={getMapsUrl()} target="_blank" rel="noopener noreferrer" className="text-link">
              {getFullAddressLine()}
            </a>
          </p>
          <p className="caption-2">
            Trainer {BUSINESS.trainerName} · Janssen Voetbalschool · KvK {BUSINESS.kvk}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <ContactLink href="/proefles-aanvragen" type="proefles" className="btn btn-primary">
              Proefles aanvragen
            </ContactLink>
            <Link href="/pakketten" className="btn btn-secondary">
              Bekijk pakketten
            </Link>
          </div>
        </aside>

        <nav aria-label="Meer blogartikelen" style={{ marginTop: "48px" }}>
          <h2
            style={{
              fontSize: "1.1rem",
              fontWeight: 700,
              margin: "0 0 14px",
              color: "#1a1a1b",
            }}
          >
            Meer artikelen
          </h2>
          <ul style={{ margin: 0, paddingLeft: "1.2em", display: "flex", flexDirection: "column", gap: "8px" }}>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`} style={link}>
                  {r.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" style={link}>
                Alle blogposts
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </main>
  );
}

export const h2: React.CSSProperties = {
  fontSize: "1.5rem",
  lineHeight: "2rem",
  fontWeight: 600,
  letterSpacing: "-0.02em",
  margin: "48px 0 16px",
  color: "#1a1a1b",
};

export const link: React.CSSProperties = { color: "#d90429", fontWeight: 600 };
