// Blog posts. Add an entry here (and its body) to publish a post.
// Keep it empty until there is real content: /blog stays noindex while this is empty.
export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO, e.g. "2026-12-01"
  updated?: string;
  body: string[]; // paragraphs; lines starting with "## " render as headings
};

export const posts: Post[] = [];
