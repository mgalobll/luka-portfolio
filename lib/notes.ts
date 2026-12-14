import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

// Dev notes: one markdown file per post in content/notes/.
// Frontmatter: title (required), date YYYY-MM-DD (required), summary, draft.
// Files starting with "_" are ignored; drafts only show up in `next dev`.

const DIR = path.join(process.cwd(), "content/notes");

export type NoteMeta = { slug: string; title: string; date: string; summary?: string };
export type Note = NoteMeta & { html: string };

function read(file: string) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const slug = file.replace(/\.md$/, "");
  if (typeof data.title !== "string") throw new Error(`notes/${file}: missing title`);
  // gray-matter parses bare YYYY-MM-DD into a Date
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`notes/${file}: date must be YYYY-MM-DD`);
  return {
    meta: { slug, title: data.title, date, summary: data.summary } as NoteMeta,
    draft: data.draft === true,
    content,
  };
}

function files() {
  if (!fs.existsSync(DIR)) return [];
  return fs.readdirSync(DIR).filter((f) => f.endsWith(".md") && !f.startsWith("_"));
}

const visible = (draft: boolean) => !draft || process.env.NODE_ENV === "development";

export function getNotes(): NoteMeta[] {
  return files()
    .map(read)
    .filter((n) => visible(n.draft))
    .map((n) => n.meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getNote(slug: string): Promise<Note | null> {
  const file = `${slug}.md`;
  if (!files().includes(file)) return null;
  const n = read(file);
  if (!visible(n.draft)) return null;
  const out = await remark().use(html).process(n.content);
  return { ...n.meta, html: String(out) };
}
