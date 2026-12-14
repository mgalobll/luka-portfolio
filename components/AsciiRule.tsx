const PATTERN = ".:*:.+".repeat(40);

export function AsciiRule() {
  return (
    <div aria-hidden="true" className="select-none overflow-hidden whitespace-nowrap text-[13px] tracking-[2px] text-line">
      {PATTERN}
    </div>
  );
}
