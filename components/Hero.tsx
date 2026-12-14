import { site } from "@/content/site";

export function Hero() {
  const keyWidth = Math.max(...site.whoami.map((w) => w.key.length), "status".length);
  return (
    <div className="flex flex-wrap items-stretch gap-10">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
        <h1 className="m-0 font-display text-[clamp(44px,14vw,76px)] font-normal leading-[0.95] tracking-[1px] text-strong">
          {site.name.split(" ").map((part, i) => (
            <span key={part}>
              {i > 0 && <br />}
              {part}
            </span>
          ))}
        </h1>
        <p className="m-0 max-w-[520px] text-[17px]">{site.bio}</p>
        <ul className="m-0 flex list-none flex-wrap gap-5 p-0 text-[13px]">
          <li><a href={`mailto:${site.links.email}`}>EMAIL</a></li>
          <li><a href={site.links.github} rel="me">GITHUB</a></li>
          <li><a href={site.links.linkedin} rel="me">LINKEDIN</a></li>
        </ul>
      </div>

      <div className="flex w-full max-w-full flex-none flex-col gap-3 sm:w-auto">
        <div className="relative min-h-[110px] flex-auto overflow-hidden border border-line bg-surface">
          {/* Plain <img>: next/image would re-encode and smear the dither pattern.
              Min size = the image's 1 cell : 1 CSS px size, so cells stay crisp unless the box outgrows it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.photo.src}
            alt={site.photo.alt}
            width={720}
            height={360}
            className="absolute left-1/2 top-1/2 h-full min-h-[180px] w-full min-w-[360px] -translate-x-1/2 -translate-y-1/2 object-cover [image-rendering:pixelated]"
          />
        </div>
        <pre
          aria-label="About me"
          className="m-0 max-w-full overflow-x-auto whitespace-pre border border-line px-[18px] py-[14px] font-mono text-[13px] leading-[1.7] text-dim"
        >
          <span className="text-accent">$ whoami</span>
          {site.whoami.map((w) => (
            <span key={w.key}>
              {"\n  "}
              <span className="text-text">{w.key.padEnd(keyWidth)}</span>
              {"  "}
              {w.value}
            </span>
          ))}
          {"\n  "}
          <span className="text-text">{"status".padEnd(keyWidth)}</span>
          {"  "}
          <span className="text-ok">
            <span aria-hidden="true">● </span>
            {site.status}
          </span>
        </pre>
      </div>
    </div>
  );
}
