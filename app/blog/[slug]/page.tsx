import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { posts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  // Next needs at least one param to build; an empty list just means no post pages exist yet.
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { title: p.title, description: p.description, type: "article", publishedTime: p.date },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return notFound();

  return (
    <main className="mx-auto w-[calc(100%-28px)] max-w-[760px] py-14 md:w-[calc(100%-40px)] md:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.updated ?? p.date,
          mainEntityOfPage: `${SITE_URL}/blog/${p.slug}`,
          publisher: { "@type": "Organization", name: "Intellisia Technologies", url: SITE_URL },
        }}
      />
      <div className="mb-6 text-[13px] text-[#738495]">
        <Link href="/blog" className="hover:text-[#155eef]">Blog</Link> / {p.title}
      </div>
      <h1 className="text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#0b1b2b]">
        {p.title}
      </h1>
      <p className="mt-3 text-sm text-[#8493a0]">{p.date}</p>
      <div className="mt-8 space-y-5 text-[16px] leading-[1.8] text-[#41566a]">
        {p.body.map((line, i) =>
          line.startsWith("## ") ? (
            <h2 key={i} className="pt-4 text-[26px] font-extrabold text-[#0b1b2b]">{line.slice(3)}</h2>
          ) : (
            <p key={i}>{line}</p>
          ),
        )}
      </div>
    </main>
  );
}
