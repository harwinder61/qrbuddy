import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and articles on hospital operations, workflows, SOPs, audits and compliance from the Qrbuddy team.",
  alternates: { canonical: "/blog" },
  // Don't index an empty page.
  robots: posts.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function BlogIndex() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="mx-auto w-[calc(100%-28px)] max-w-[900px] py-14 md:w-[calc(100%-40px)] md:py-20">
      <h1 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-[-0.04em] text-[#0b1b2b]">
        Blog
      </h1>
      {sorted.length === 0 ? (
        <p className="mt-6 text-[16px] leading-[1.8] text-[#607083]">
          Articles are coming soon. In the meantime, explore the{" "}
          <Link href="/qrbuddy" className="font-semibold text-[#155eef] hover:underline">
            Qrbuddy platform
          </Link>
          .
        </p>
      ) : (
        <ul className="mt-8 space-y-6">
          {sorted.map((p) => (
            <li key={p.slug} className="rounded-2xl border border-[#dce6ee] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#8493a0]">{p.date}</p>
              <h2 className="mt-2 text-[22px] font-extrabold text-[#0b1b2b]">
                <Link href={`/blog/${p.slug}`} className="hover:text-[#155eef]">
                  {p.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#607083]">{p.description}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
