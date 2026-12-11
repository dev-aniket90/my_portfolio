import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-ink/20 bg-peach py-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-ink/60">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
        <a href="#" className="hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
