import { testimonials } from "@/data/content";
import { Section, SectionHeading } from "./ui";

export default function Testimonials() {
  return (
    <Section id="testimonials" bg="bg-rose">
      <SectionHeading eyebrow="Kind words" title="What clients say" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="card flex flex-col p-6">
            <span className="text-4xl leading-none font-bold text-pop [-webkit-text-stroke:1.5px_#2d2a3e]">
              &ldquo;
            </span>
            <blockquote className="mt-2 flex-1 text-ink/80">{t.quote}</blockquote>
            <figcaption className="mt-6 border-t border-ink/15 pt-4">
              <span className="block font-bold">{t.name}</span>
              <span className="block text-sm text-ink/55">{t.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
