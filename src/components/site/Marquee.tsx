export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-surface/40 py-4">
      <div className="marquee flex w-max gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="font-display text-2xl text-muted-foreground">
            {t} <span className="mx-6 text-primary">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}