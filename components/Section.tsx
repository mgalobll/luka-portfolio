export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-18">
      <div className="mb-6 space-y-2">
        {eyebrow ? (
          <p className="text-xs font-semibold tracking-widest text-muted uppercase">{eyebrow}</p>
        ) : null}
        <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
      </div>
      {children}
    </section>
  );
}
