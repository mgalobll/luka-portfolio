export function Section({
  id,
  title,
  aside,
  gap = "gap-6",
  className = "",
  children,
}: {
  id?: string;
  title: string;
  aside?: React.ReactNode;
  gap?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id && `${id}-h`} className={`flex scroll-mt-8 flex-col ${gap} ${className}`}>
      <div className="flex items-baseline justify-between gap-4">
        <SectionHeading id={id && `${id}-h`}>{title}</SectionHeading>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function SectionHeading({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="m-0 text-[13px] font-semibold uppercase tracking-[3px] text-accent">
      <span aria-hidden="true">&gt;&gt;&gt; </span>
      {children}
    </h2>
  );
}
