import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05080d]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-slate-200">
            {PROFILE.name} · Senior Full-Stack Software Engineer
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-500">
            Built with Next.js App Router, TypeScript &amp; Tailwind CSS
          </p>
        </div>
        <div className="flex items-center gap-5 font-mono text-xs">
          <a
            href="#architecture"
            className="transition hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Architecture
          </a>
          <a
            href="#experience"
            className="transition hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="transition hover:text-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-sky-400 transition hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            ↑ Top
          </a>
        </div>
      </div>
    </footer>
  );
}
