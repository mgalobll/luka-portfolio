import Link from "next/link";
import type { NoteMeta } from "@/lib/notes";

export function NotesList({ notes, withSummary = false }: { notes: NoteMeta[]; withSummary?: boolean }) {
  if (notes.length === 0) {
    return <p className="m-0 text-dim">Nothing published yet.</p>;
  }
  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
      {notes.map((n) => (
        <li key={n.slug}>
          <Link href={`/notes/${n.slug}`} className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-text">
            <span>{n.title}</span>
            <time dateTime={n.date} className="text-[13px] text-dim">{n.date}</time>
          </Link>
          {withSummary && n.summary && <p className="m-0 mt-1 text-[14px] text-dim">{n.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
