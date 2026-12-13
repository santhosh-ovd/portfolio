import { CASE_STUDIES, type CaseStudy } from "@/data/portfolio";
import { CheckIcon } from "./Icons";

function ArchitectureDiagram({ type }: { type: CaseStudy["diagramType"] }) {
  if (type === "graphql") {
    return (
      <svg
        viewBox="0 0 420 110"
        className="h-28 w-full rounded-xl border border-slate-800/90 bg-[#05080f] p-2"
        role="img"
        aria-label="GraphQL DataLoader batching architecture diagram"
      >
        <rect x="10" y="34" width="84" height="42" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.5" />
        <text x="52" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Client</text>
        <text x="52" y="66" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">-40% Payload</text>

        <path d="M94 55 L128 55" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />

        <rect x="128" y="28" width="110" height="54" rx="8" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.6" />
        <text x="183" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">GraphQL +</text>
        <text x="183" y="61" textAnchor="middle" fill="#c4b5fd" fontSize="10" fontFamily="monospace">DataLoader</text>
        <text x="183" y="74" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">Batch + Cache</text>

        <path d="M238 55 L276 55" stroke="#34d399" strokeWidth="1.5" />

        <rect x="276" y="34" width="132" height="42" rx="8" fill="#0f172a" stroke="#34d399" strokeOpacity="0.5" />
        <text x="342" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Batched DB / API</text>
        <text x="342" y="66" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">0 N+1 Queries</text>
      </svg>
    );
  }

  if (type === "webhook") {
    return (
      <svg
        viewBox="0 0 420 110"
        className="h-28 w-full rounded-xl border border-slate-800/90 bg-[#05080f] p-2"
        role="img"
        aria-label="Multi-partner idempotent webhook engine diagram"
      >
        <rect x="10" y="28" width="92" height="54" rx="8" fill="#0f172a" stroke="#fbbf24" strokeOpacity="0.5" />
        <text x="56" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">10+ Pharmacy</text>
        <text x="56" y="64" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">Webhooks</text>

        <path d="M102 55 L136 55" stroke="#fbbf24" strokeWidth="1.5" />

        <rect x="136" y="28" width="122" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.6" />
        <text x="197" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">HMAC + Redis</text>
        <text x="197" y="61" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">Idempotency</text>
        <text x="197" y="74" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">Deduped Events</text>

        <path d="M258 55 L292 55" stroke="#34d399" strokeWidth="1.5" />

        <rect x="292" y="28" width="116" height="54" rx="8" fill="#0f172a" stroke="#34d399" strokeOpacity="0.5" />
        <text x="350" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">PG State TX</text>
        <text x="350" y="64" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">+ Notifications</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 110"
      className="h-28 w-full rounded-xl border border-slate-800/90 bg-[#05080f] p-2"
      role="img"
      aria-label="Kafka event pipeline and PostgreSQL Redis optimization diagram"
    >
      <rect x="10" y="34" width="92" height="42" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.5" />
      <text x="56" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Apache Kafka</text>
      <text x="56" y="66" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">Async Events</text>

      <path d="M102 55 L136 55" stroke="#38bdf8" strokeWidth="1.5" />

      <rect x="136" y="28" width="124" height="54" rx="8" fill="#0f172a" stroke="#34d399" strokeOpacity="0.6" />
      <text x="198" y="48" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Redis + PG</text>
      <text x="198" y="61" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">Mat. Views</text>
      <text x="198" y="74" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">-30% Latency</text>

      <path d="M260 55 L294 55" stroke="#a78bfa" strokeWidth="1.5" />

      <rect x="294" y="34" width="114" height="42" rx="8" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.5" />
      <text x="351" y="53" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">Sentry Alerts</text>
      <text x="351" y="66" textAnchor="middle" fill="#c4b5fd" fontSize="9" fontFamily="monospace">-25% Downtime</text>
    </svg>
  );
}

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          Architecture Case Studies
        </p>
        <h2
          id="case-studies-heading"
          className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          Deep-Dive Engineering Systems
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          Real production architectures designed to solve throughput, consistency,
          and latency bottlenecks.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {CASE_STUDIES.map((study) => (
          <article
            key={study.id}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition hover:border-sky-500/40"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-sky-400">
                  CASE {study.number}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {study.company}
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-white">
                {study.title}
              </h3>
              <p className="mt-1.5 text-xs text-slate-400">{study.subtitle}</p>

              <div className="mt-4">
                <ArchitectureDiagram type={study.diagramType} />
              </div>

              <div className="mt-5 space-y-3 text-xs leading-relaxed">
                <div>
                  <span className="font-mono font-semibold text-amber-300">
                    PROBLEM:{" "}
                  </span>
                  <span className="text-slate-300">{study.problem}</span>
                </div>
                <div>
                  <span className="font-mono font-semibold text-sky-300">
                    SOLUTION:{" "}
                  </span>
                  <span className="text-slate-300">{study.solution}</span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-slate-800/80 pt-4">
                {study.impact.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-medium text-emerald-300"
                  >
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
