import Link from "next/link";
import { site } from "@/content/site";
import { getNotes } from "@/lib/notes";
import { Shell } from "@/components/Shell";
import { Hero } from "@/components/Hero";
import { AsciiRule } from "@/components/AsciiRule";
import { Section } from "@/components/Section";
import { WorkItem } from "@/components/WorkItem";
import { ProjectCard } from "@/components/ProjectCard";
import { Education } from "@/components/Education";
import { NotesList } from "@/components/NotesList";
import { Contact } from "@/components/Contact";

export default function Page() {
  const notes = getNotes();
  return (
    <Shell>
      <Hero />
      <AsciiRule />

      <Section id="work" title="Work">
        {site.work.map((r) => (
          <WorkItem key={`${r.title}-${r.start}`} role={r} />
        ))}
      </Section>

      <Section
        id="projects"
        title="Projects"
        aside={<span className="text-[12px] text-dim">{site.projects.length} projects</span>}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
          {site.projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} letter={String.fromCharCode(97 + i)} />
          ))}
        </div>
      </Section>

      <Education />

      <Section
        id="notes"
        title="Dev notes"
        gap="gap-4"
        aside={
          notes.length > site.notesOnHome ? (
            <Link href="/notes" className="text-[13px]">
              <span aria-hidden="true">[[ </span>ALL<span aria-hidden="true"> → ]]</span>
            </Link>
          ) : undefined
        }
      >
        <NotesList notes={notes.slice(0, site.notesOnHome)} />
      </Section>

      <Contact />
    </Shell>
  );
}
