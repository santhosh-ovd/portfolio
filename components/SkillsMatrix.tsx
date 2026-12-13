import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsMatrix() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          Technical Skills Matrix
        </p>
        <h2
          id="skills-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Production Stack Across Backend, Frontend &amp; Infrastructure
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Battle-tested tools used to build low-latency APIs, event-driven pipelines,
          and accessible React/Next.js applications.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="glass-panel flex flex-col rounded-2xl p-6 transition hover:border-slate-600/70"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-white">
                {category.title}
              </h3>
              <span className="font-mono text-xs text-sky-400">
                {category.skills.length}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
              {category.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={category.title}>
              {category.skills.map((skill) => (
                <li key={skill}>
                  <span className="inline-block rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-sky-500/40 hover:text-sky-200">
                    {skill}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
