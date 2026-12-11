import { projects, type Project } from "@/data/content";
import { Section, SectionHeading } from "./ui";

// Placeholder "screenshot": a dark mock browser window. Replace with a real
// <Image src="/projects/..." /> once you have screenshots.
function MockScreen({ p }: { p: Project }) {
  return (
    <div className="card p-4">
      <div
        className="aspect-[16/10] overflow-hidden rounded-md p-5 text-ink"
        style={{ background: p.accent }}
      >
        <div className="flex items-center justify-between text-[10px] text-ink/60">
          <span className="font-semibold text-ink">{p.title}</span>
          <span className="flex gap-3">
            <span>Home</span>
            <span>Features</span>
            <span>Pricing</span>
            <span className="rounded border border-ink bg-paper px-2 py-0.5">
              Get started
            </span>
          </span>
        </div>
        <p className="mt-[8%] text-[10px] uppercase tracking-widest text-ink/50">
          {p.category}
        </p>
        <p className="mt-2 max-w-[75%] text-xl leading-tight font-bold sm:text-2xl">
          {p.headline}
          <br />
          <span className="bg-paper px-1 box-decoration-clone">
            {p.highlight}
          </span>
        </p>
        <div className="mt-4 flex gap-2">
          <span className="h-5 w-20 rounded border border-ink bg-ink" />
          <span className="h-5 w-16 rounded border border-ink bg-paper" />
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-10 rounded border border-ink/20 bg-paper/60"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <Section id="work" bg="bg-lavender">
      <SectionHeading
        eyebrow="Selected work"
        title="Eight projects worth opening"
      />
      <div className="mt-14 space-y-20">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="grid items-center gap-10 md:grid-cols-2"
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <MockScreen p={p} />
            </div>
            <div>
              <p className="text-xs tracking-widest text-ink/60">
                {String(i + 1).padStart(2, "0")} / {p.year} · {p.category}
              </p>
              <h3 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                {p.title}
              </h3>
              <p className="mt-4 text-ink/70">{p.description}</p>
              <span className="mt-5 inline-block rounded-md border border-ink bg-mint px-2.5 py-1 text-xs font-semibold">
                ★ {p.result}
              </span>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
              {/* <a href={p.liveUrl} className="btn mt-6 px-5 py-2.5">
                View the project →
              </a> */}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
