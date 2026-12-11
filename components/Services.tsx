import { services } from "@/data/content";
import { Section, SectionHeading } from "./ui";

const tints = ["bg-lavender", "bg-mint", "bg-peach", "bg-rose", "bg-butter", "bg-sky"];

export default function Services() {
  return (
    <Section id="services" bg="bg-sky">
      <SectionHeading
        eyebrow="Services"
        title="What I can build for you"
        subtitle="Custom software tailored to your business, from first idea to production and beyond."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div key={s.title} className="card p-6 transition hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-lg border-2 border-ink text-xl ${tints[i % tints.length]}`}>
                {s.icon}
              </span>
              <span className="text-xs tracking-widest text-ink/40">0{i + 1}</span>
            </div>
            <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
