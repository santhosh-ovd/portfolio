import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-y border-slate-800/80 bg-[#070b13]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Career Timeline
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            5 Years Delivering Production Systems at Scale
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            From logistics telecalling and Kafka pipelines to enterprise GraphQL
            migrations and healthcare partner integrations.
          </p>
        </div>

        <ol className="relative mt-10 space-y-8 border-l border-slate-800 pl-6 sm:pl-8">
          {EXPERIENCES.map((exp) => (
            <li key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[39px] ${
                  exp.current
                    ? "border-emerald-400 bg-emerald-400/20 ring-4 ring-emerald-500/15"
                    : "border-sky-400/70 bg-slate-950"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    exp.current ? "bg-emerald-400" : "bg-sky-400"
                  }`}
                />
              </span>

              <div className="glass-panel rounded-2xl p-6 transition hover:border-slate-600/70">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-white">
                        {exp.company}
                      </h3>
                      {exp.client && (
                        <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 font-mono text-xs text-sky-300">
                          Client: {exp.client}
                        </span>
                      )}
                      {exp.current && (
                        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs text-emerald-300">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-sky-300">
                      {exp.role}
                    </p>
                  </div>

                  <div className="font-mono text-xs text-slate-400 sm:text-right">
                    <p className="text-slate-200">{exp.period}</p>
                    <p className="mt-0.5">{exp.location}</p>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 glass-panel rounded-2xl p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
                Education &amp; Languages
              </p>
              <h3 className="mt-1.5 text-base font-semibold text-white">
                {EDUCATION.degree}
              </h3>
              <p className="mt-0.5 text-sm text-slate-300">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>
            </div>
            <div className="font-mono text-xs text-slate-400 sm:text-right">
              <p className="text-slate-200">{EDUCATION.period}</p>
              <p className="mt-1">
                Languages: {EDUCATION.languages.join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
