import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/blog";
import { getSiteUrl } from "@/lib/site";
import { BUSINESS } from "@/lib/business";

const blogDescription =
  "Artikelen over extra voetbaltraining in Venlo en Limburg: naast de club, techniek, individuele trainers en hoe je de juiste training kiest.";

export const metadata: Metadata = {
  title: "Blog: voetbaltraining Venlo en Limburg",
  description: blogDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Janssen Voetbalschool Venlo",
    description: "Gidsen over voetbaltraining in Venlo en Limburg.",
    url: "/blog",
  },
};

export default function BlogIndexPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Janssen Voetbalschool Blog",
    description: blogDescription,
    url: `${siteUrl}/blog`,
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: siteUrl,
    },
    blogPost: BLOG_POSTS.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${siteUrl}/blog/${p.slug}`,
      datePublished: p.datePublished,
      description: p.description,
    })),
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="page-intro">
        <div className="page-intro-inner">
          <p className="eyebrow">Blog</p>
          <h1 className="heading-2 text-fade">Voetbaltraining in Venlo en Limburg</h1>
          <p className="body-2 muted measure">
            Praktische artikelen voor ouders en jeugdspelers die naast de club
            willen trainen. Focus op Venlo, met context voor heel Limburg.
          </p>
        </div>
      </header>

      <div className="prose" style={{ paddingTop: 16 }}>
        <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 32 }}>
          {BLOG_POSTS.map((post) => (
            <li key={post.slug}>
              <p className="caption-2 muted" style={{ marginBottom: 8 }}>
                {new Date(post.datePublished).toLocaleDateString("nl-NL", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <h2 className="heading-5" style={{ marginBottom: 12 }}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="body-3" style={{ marginBottom: 12 }}>
                {post.lead}
              </p>
              <Link href={`/blog/${post.slug}`} className="text-link">
                Lees het artikel
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
