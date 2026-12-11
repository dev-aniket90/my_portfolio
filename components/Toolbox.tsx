import { skillGroups } from "@/data/content";
import { Section, SectionHeading } from "./ui";

export default function Toolbox() {
  return (
    <Section id="toolbox" bg="bg-mint">
      <SectionHeading eyebrow="Toolbox" title="What I build with" />
      <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
        {skillGroups.map((g) => (
          <div key={g.label} className="grid gap-3 py-4 sm:grid-cols-[140px_1fr] sm:items-center">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">{g.label}</p>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="rounded-lg border border-ink/15 bg-paper px-3 py-1.5 text-sm">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
