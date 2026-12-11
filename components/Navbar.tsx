"use client";

import { useState } from "react";
import { profile } from "@/data/content";

const links = [
  { href: "#services", label: "Services" },
  { href: "#toolbox", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a
          href="#"
          className="grid h-11 w-11 place-items-center rounded-lg border-2 border-ink bg-pop text-sm font-bold shadow-[2px_2px_0_0_#2d2a3e]"
        >
          {profile.initials}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7 text-sm text-ink/80">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn px-4 py-1.5 text-sm">
            Hire me ↓
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-ink md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <ul className="border-y-2 border-ink bg-cream px-6 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-ink/80">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
