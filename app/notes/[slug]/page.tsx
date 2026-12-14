import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getNotes } from "@/lib/notes";
import { Shell } from "@/components/Shell";

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const note = await getNote(params.slug);
  return note ? { title: note.title, description: note.summary } : {};
}

export default async function NotePage({ params }: { params: { slug: string } }) {
  const note = await getNote(params.slug);
  if (!note) notFound();
  return (
    <Shell cwd={`notes/${note.slug}`}>
      <article className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <time dateTime={note.date} className="text-[13px] text-dim">{note.date}</time>
          <h1 className="m-0 text-[24px] font-semibold leading-tight text-strong">{note.title}</h1>
        </header>
        {/* Markdown is authored in-repo by the site owner, so rendering it as HTML is fine. */}
        <div className="prose-notes max-w-[680px]" dangerouslySetInnerHTML={{ __html: note.html }} />
      </article>
      <Link href="/notes" className="text-[13px]">
        <span aria-hidden="true">[[ </span>← ALL NOTES<span aria-hidden="true"> ]]</span>
      </Link>
    </Shell>
  );
}
