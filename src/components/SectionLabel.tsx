type SectionLabelProps = {
  index: string;
  total?: string;
  children: string;
};

/** Reserved for content that is actually a sequence — project index, process stage, case-study section. */
export function SectionLabel({ index, total, children }: SectionLabelProps) {
  return (
    <div className="flex items-baseline gap-2 font-sans text-xs uppercase tracking-[0.16em] text-bone-dim">
      <span className="text-signal">
        {index}
        {total ? ` / ${total}` : ""}
      </span>
      <span>{children}</span>
    </div>
  );
}
