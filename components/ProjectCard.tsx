import { Badge } from "./Badge";
import { ButtonLink } from "./ButtonLink";

type Link = { label: string; href: string };
type Props = {
  title: string;
  description: string;
  tech: string[];
  links?: Link[];
};

export function ProjectCard({ title, description, tech, links }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-6 hover:bg-card/60 transition shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-muted leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      {links?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {links.map((l) => (
            <ButtonLink key={l.href} href={l.href} external>
              {l.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
    </div>
  );
}
