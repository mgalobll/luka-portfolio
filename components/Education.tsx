import { site } from "@/content/site";
import { Section } from "./Section";
import { Tags } from "./Tags";

export function Education() {
  const e = site.education;
  return (
    <Section id="education" title="Education" gap="gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="m-0 text-[17px] font-semibold text-strong">
          {e.degree} <span className="font-normal text-dim">@ {e.school}</span>
        </h3>
        <span className="text-[13px] text-dim">{e.year}</span>
      </div>
      <Tags items={e.honours} sep=" / " />
      <ul className="m-0 mt-1 flex list-none flex-col gap-2.5 p-0 text-[14px]">
        {e.projects.map((p, i) => {
          const branch = i === e.projects.length - 1 ? "└─" : "├─";
          const inner = (
            <>
              <span aria-hidden="true" className="flex-none text-line">{branch}</span>
              <span>
                <span className="font-semibold text-strong">{p.title}</span>
                {p.award && (
                  <span className="text-[13px] text-ok">
                    {" "}
                    <span aria-hidden="true">★ </span>
                    {p.award}
                  </span>
                )}
                <br />
                <span>{p.summary}</span> <Tags items={p.tags} className="tracking-[1px]" />
              </span>
            </>
          );
          return (
            <li key={p.title}>
              {p.href ? (
                <a href={p.href} className="group flex gap-3 text-text hover:text-text hover:no-underline">
                  {inner}
                </a>
              ) : (
                <div className="flex gap-3">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
