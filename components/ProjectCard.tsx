import type { Project } from "@/content/site";
import { Tags } from "./Tags";

export function ProjectCard({ project, letter }: { project: Project; letter: string }) {
  const body = (
    <>
      <h3 className="m-0 text-[15px] font-semibold text-strong">
        <span className="text-accent">{letter})</span> {project.title}
        {project.href && <span aria-hidden="true" className="text-dim"> ↗</span>}
      </h3>
      <p className="m-0 text-[14px]">{project.summary}</p>
      <Tags items={project.tags} className="mt-auto tracking-[1px]" />
    </>
  );
  const box = "flex flex-col gap-1.5 border border-line px-[18px] py-4 text-text";

  // Only real links get link styling; private/internal projects are plain cards.
  return project.href ? (
    <a href={project.href} className={`${box} transition-colors hover:border-accent hover:text-text hover:no-underline`}>
      {body}
    </a>
  ) : (
    <article className={box}>{body}</article>
  );
}
