export default function SectionHeading({
  eyebrow,
  title,
  file,
}: {
  eyebrow: string;
  title: string;
  file: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-ink-borderSoft pb-4">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-text-faint">{eyebrow}</span>
        <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
          {title}
        </h2>
      </div>
      <span className="hidden font-mono text-xs text-text-faint sm:block">
        {file}
      </span>
    </div>
  );
}
