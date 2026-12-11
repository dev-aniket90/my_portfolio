import { process } from "@/data/content";
import { Section, SectionHeading } from "./ui";

export default function Process() {
  return (
    <Section id="process" bg="bg-butter">
      <SectionHeading eyebrow="Process" title="How we'll work together" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {process.map((p) => (
          <div key={p.step} className="card p-6">
            <span className="inline-block rounded-md border border-ink bg-pop px-2 py-0.5 text-xs font-bold">
              {p.step}
            </span>
            <h3 className="mt-4 text-lg font-bold">{p.title}</h3>
            <p className="mt-2 text-sm text-ink/65">{p.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
