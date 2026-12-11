export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium shrink-0 whitespace-nowrap uppercase tracking-[0.2em] text-ink/70">{children}</span>
      <span className="h-px min-w-6 flex-1 max-w-sm bg-ink/25" />
    </div>
  );
}

export function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 max-w-2xl text-ink/60">{subtitle}</p>}
    </div>
  );
}

export function Section({
  id,
  bg = "bg-cream",
  children,
}: {
  id?: string;
  bg?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`scroll-mt-16 border-t-2 border-ink py-24 ${bg}`}>
      <div className="mx-auto max-w-5xl px-6">{children}</div>
    </section>
  );
}

export function ArrowDot() {
  return (
    <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-pop text-sm">→</span>
  );
}

export function Bullet() {
  return <span className="mt-[0.45rem] h-2 w-2 shrink-0 border border-ink bg-pop" />;
}
