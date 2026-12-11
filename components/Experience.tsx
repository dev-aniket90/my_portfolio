"use client";

import { useEffect, useState } from "react";
import { education, experience } from "@/data/content";
import { Bullet, Eyebrow } from "./ui";

export default function Experience() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document
      .querySelectorAll("[data-job]")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="scroll-mt-16 border-t-2 border-ink bg-cream py-24"
    >
      <div className="mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-[260px_1fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Eyebrow>Experience</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Where I&apos;ve been
          </h2>
          <ul className="mt-8 hidden space-y-1 lg:block">
            {experience.map((job, i) => (
              <li key={job.company}>
                <a
                  href={`#job-${i}`}
                  className={`flex gap-3 rounded-lg px-3 py-2.5 transition ${
                    active === i
                      ? "bg-lavender text-ink"
                      : "text-ink/55 hover:text-ink"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border border-ink ${
                      active === i ? "bg-pop" : "bg-transparent opacity-50"
                    }`}
                  />
                  <span>
                    <span className="block font-medium">{job.company}</span>
                    <span className="block text-xs opacity-80">
                      {job.role} · {job.period}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <div className="card mt-8 bg-mint p-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">
              Education
            </p>
            <p className="mt-2 font-bold">{education.degree}</p>
            <p className="text-sm text-ink/70">{education.school}</p>
            <p className="text-sm text-ink/55">{education.period}</p>
          </div>
        </div>

        <div className="space-y-8">
          {experience.map((job, i) => (
            <article
              key={job.company}
              id={`job-${i}`}
              data-job
              data-index={i}
              className="card scroll-mt-24 p-7"
            >
              <p className="text-sm">
                <span className="font-semibold">{job.period}</span>
                <span className="text-ink/50"> · {job.location}</span>
              </p>
              <h3 className="mt-2 text-xl font-bold">
                {job.role} <span className="text-ink/50">@ {job.company}</span>
              </h3>
              <p className="mt-3 text-ink/70">{job.summary}</p>
              <ul className="mt-5 space-y-3 text-ink/75">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <Bullet />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {job.stack.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
