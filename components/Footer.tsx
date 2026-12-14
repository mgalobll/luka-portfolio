import { site } from "@/content/site";
import { AsciiRule } from "./AsciiRule";

export function Footer() {
  return (
    <footer className="flex flex-col gap-3 text-[13px] text-dim">
      <AsciiRule />
      <div className="flex flex-wrap justify-between gap-2">
        <span>© 2026 {site.name}</span>
        <span aria-hidden="true">
          {site.prompt.user}@{site.prompt.host}:~$ exit
        </span>
      </div>
    </footer>
  );
}
