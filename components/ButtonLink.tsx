import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
};

export function ButtonLink({ href, children, variant = "secondary", external }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition " +
    "focus:outline-none focus:ring-2 focus:ring-accent/60 focus:ring-offset-0";
  const styles =
    variant === "primary"
      ? "bg-accent text-black hover:opacity-90 shadow-soft"
      : "border border-border bg-card/40 hover:bg-card/70";

  const common = `${base} ${styles}`;

  if (external) {
    return (
      <a className={common} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link className={common} href={href}>
      {children}
    </Link>
  );
}
