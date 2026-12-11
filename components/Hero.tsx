import Image from "next/image";
import { profile } from "@/data/content";
import { ArrowDot } from "./ui";

export default function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="relative overflow-hidden pt-32 pb-24">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-lavender blur-3xl" />
      <div className="pointer-events-none absolute top-64 right-40 h-72 w-72 rounded-full bg-rose blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-6rem] h-80 w-80 rounded-full bg-mint blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="flex items-center gap-3">
          <span className="text-xs font-medium shrink-0 whitespace-nowrap uppercase tracking-[0.2em] text-ink/70">
            {profile.location}
          </span>
          <span className="h-px min-w-6 flex-1 max-w-sm bg-ink/25" />
        </div>

        <div className="mt-8 flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <h1 className="min-w-0 flex-1 text-[clamp(3.25rem,8.5vw,7.25rem)] leading-[0.84] font-bold uppercase tracking-[-0.045em]">
            {first}
            <br />
            {rest.join(" ")}
          </h1>

          <div className="card w-44 shrink-0 self-start bg-lavender p-2 sm:w-48 sm:self-auto md:w-65">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[10px] border border-ink/15">
              <Image
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                fill
                sizes="(max-width: 640px) 176px, (max-width: 768px) 192px, 224px"
                className="object-cover object-top"
                preload
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-3xl text-3xl leading-tight sm:text-5xl sm:leading-[1.1]">
          Full stack engineer building{" "}
          <strong className="font-bold">web apps, and ERP/CRM systems</strong>{" "}
          for growing businesses.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#work" className="btn py-2 pr-2 pl-5">
            See the work <ArrowDot />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-3 rounded-full border-2 border-dashed border-ink/40 px-5 py-2.5 text-sm text-ink/80 hover:border-ink"
          >
            <span className="h-2 w-2 rounded-full border border-ink bg-pop" />
            {profile.availability}
            <span className="shrink-0 whitespace-nowrap rounded-full border border-ink bg-pop px-2 py-0.5 text-[11px] font-semibold">
              hire me
            </span>
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {profile.stats.map((s, i) => (
            <div
              key={s.label}
              className={`card p-5 ${["bg-lavender", "bg-mint", "bg-peach", "bg-sky"][i % 4]}`}
            >
              <dt className="text-2xl font-bold tracking-tight sm:text-3xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-sm text-ink/60">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
