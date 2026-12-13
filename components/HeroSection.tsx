import Image from "next/image";
import { KPI_HIGHLIGHTS, PROFILE, type KpiCard } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
  TerminalIcon,
} from "./Icons";

const ACCENT_STYLES: Record<KpiCard["accent"], string> = {
  sky: "border-sky-500/25 hover:border-sky-400/50 from-sky-500/10 to-transparent text-sky-400",
  emerald:
    "border-emerald-500/25 hover:border-emerald-400/50 from-emerald-500/10 to-transparent text-emerald-400",
  violet:
    "border-violet-500/25 hover:border-violet-400/50 from-violet-500/10 to-transparent text-violet-400",
  amber:
    "border-amber-500/25 hover:border-amber-400/50 from-amber-500/10 to-transparent text-amber-400",
};

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.14),transparent)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col-reverse items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>5 Years Experience · Open to Global Remote &amp; Relocation</span>
          </div>

          <p className="mb-3 font-mono text-sm font-medium text-sky-400">
            {PROFILE.title}
          </p>

          <h1
            id="hero-heading"
            className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.subheadline}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-sky-400" />
              {PROFILE.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#architecture"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <TerminalIcon className="h-4 w-4" />
              Explore Live Architecture
            </a>

            <a
              href={PROFILE.resumePath}
              download="Santhoshkumar-A-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <DownloadIcon className="h-4 w-4 text-sky-400" />
              Download Resume
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Santhoshkumar A on GitHub"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-slate-500" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Santhoshkumar A on LinkedIn"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <LinkedInIcon className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-slate-500" />
            </a>
          </div>
          </div>

          <div className="shrink-0">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-2 shadow-2xl shadow-sky-500/10">
              <Image
                src="/profile.jpg"
                alt={`${PROFILE.name} professional portrait`}
                width={220}
                height={220}
                unoptimized
                priority
                fetchPriority="high"
                className="h-36 w-36 rounded-2xl object-cover object-top sm:h-44 sm:w-44 lg:h-48 lg:w-48"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_HIGHLIGHTS.map((kpi) => (
            <div
              key={`${kpi.company}-${kpi.metric}`}
              className={`glass-panel rounded-2xl bg-gradient-to-br p-5 transition duration-200 hover:-translate-y-0.5 ${ACCENT_STYLES[kpi.accent]}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  {kpi.company}
                </span>
                <span className="rounded-md border border-slate-700/70 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  Verified Impact
                </span>
              </div>
              <p className="mt-3 font-mono text-2xl font-bold tracking-tight">
                {kpi.metric}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-100">
                {kpi.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {kpi.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
