export function Tags({ items, sep = " · ", className = "" }: { items: string[]; sep?: string; className?: string }) {
  return <span className={`tagline ${className}`}>{items.join(sep)}</span>;
}
