import type { Metadata } from "next";
import { getNotes } from "@/lib/notes";
import { Shell } from "@/components/Shell";
import { Section } from "@/components/Section";
import { NotesList } from "@/components/NotesList";

export const metadata: Metadata = { title: "Dev notes" };

export default function NotesIndex() {
  return (
    <Shell cwd="notes">
      <Section title="Dev notes" gap="gap-4">
        <NotesList notes={getNotes()} withSummary />
      </Section>
    </Shell>
  );
}
