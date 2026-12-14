import type { Role } from "@/content/site";
import { Tags } from "./Tags";

export function WorkItem({ role }: { role: Role }) {
  const current = role.end === null;
  return (
    <article className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="m-0 text-[17px] font-semibold text-strong">
          {role.title} <span className="font-normal text-dim">@ {role.org}</span>
        </h3>
        <span className={`text-[13px] ${current ? "text-ok" : "text-dim"}`}>
          {role.start} --- {role.end ?? "now"}
        </span>
      </div>
      <Tags items={role.tags} sep=" / " />
      <p className="m-0 max-w-[680px]">{role.summary}</p>
    </article>
  );
}
