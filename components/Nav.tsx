import { Container } from "./Container";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <div className="sticky top-0 z-50 border-b border-border/70 bg-bg/70 backdrop-blur">
      <Container>
        <div className="flex h-14 items-center justify-between">
          <a href="#" className="font-semibold tracking-tight">
            Luka Mgaloblishvili
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted hover:text-text transition"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href="/resume.pdf"
            className="text-sm rounded-xl border border-border bg-card/40 px-3 py-1.5 hover:bg-card/70 transition"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </div>
      </Container>
    </div>
  );
}
