"use client";

import { useState } from "react";
import { profile } from "@/data/content";
import { ArrowDot } from "./ui";

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full rounded-xl border-2 border-ink bg-paper px-4 py-3 placeholder-ink/40 outline-none focus:shadow-[3px_3px_0_0_#2d2a3e]";

  return (
    <section id="contact" className="scroll-mt-16 border-t-2 border-ink bg-peach py-24">
      <div className="mx-auto grid max-w-5xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-6xl leading-[0.95] font-bold tracking-[-0.03em] sm:text-7xl">
            Let&apos;s build
            <br />
            something.
          </h2>
          <p className="mt-6 max-w-md text-ink/70">
            Tell me about your project and I&apos;ll get back to you within 24 hours with next steps.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block border-b-4 border-pop pb-1 text-2xl font-medium sm:text-3xl"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn px-4 py-1.5 text-sm">
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={onSubmit} className="card space-y-4 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink/60">Start a project</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder="Your name" className={input} />
            <input name="email" type="email" required placeholder="Your email" className={input} />
          </div>
          <select name="budget" defaultValue="" className={input}>
            <option value="" disabled>
              Project budget
            </option>
            <option>Under $5k</option>
            <option>$5k – $15k</option>
            <option>$15k – $50k</option>
            <option>$50k+</option>
          </select>
          <textarea name="message" required rows={5} placeholder="Tell me about your project" className={input} />
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn bg-pop py-2 pr-2 pl-5 font-semibold disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send message"} <ArrowDot />
          </button>
          {status === "sent" && <p className="font-medium">Thanks! I&apos;ll be in touch soon.</p>}
          {status === "error" && <p className="text-red-700">Something went wrong. Please email me directly.</p>}
        </form>
      </div>
    </section>
  );
}
