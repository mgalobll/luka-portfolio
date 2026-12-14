import { site } from "@/content/site";
import { SectionHeading } from "./Section";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="flex scroll-mt-8 flex-col gap-3 border border-line px-6 py-5">
      <SectionHeading id="contact-h">Contact</SectionHeading>
      <p className="m-0 max-w-[620px]">{site.contact.blurb}</p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={`mailto:${site.links.email}`}
          className="inline-flex min-h-[44px] items-center bg-accent px-[18px] font-semibold text-bg hover:bg-accent-hover hover:text-bg hover:no-underline"
        >
          {site.links.email}
        </a>
        <span className="text-[13px] text-dim">
          or <a href={site.links.linkedin}>LINKEDIN</a>
        </span>
      </div>
    </section>
  );
}
