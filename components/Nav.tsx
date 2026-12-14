import Link from "next/link";
import { nav, site } from "@/content/site";

export function Nav({ cwd = "home" }: { cwd?: string }) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-line pb-4 text-[13px]">
      <Link href="/" className="text-dim hover:text-dim hover:no-underline">
        {site.prompt.user}@{site.prompt.host}:~$ <span className="text-text">cd {cwd}</span>
        <span className="cursor" aria-hidden="true" />
      </Link>
      <nav aria-label="Sections">
        <ul className="m-0 flex list-none flex-wrap gap-5 p-0">
          {nav.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span aria-hidden="true">[[ </span>
                {l.label}
                <span aria-hidden="true"> ]]</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
