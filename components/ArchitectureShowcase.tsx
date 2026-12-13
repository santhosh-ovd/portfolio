"use client";

import { useState, useEffect, useRef, type KeyboardEvent } from "react";
import { PlayIcon } from "./Icons";

type ScenarioId = "graphql" | "redis" | "webhook";

interface TraceStep {
  step: string;
  detail: string;
  ms: number;
  status: "ok" | "warn" | "cached";
}

interface ScenarioConfig {
  id: ScenarioId;
  tabLabel: string;
  companyTag: string;
  title: string;
  description: string;
  baselineLabel: string;
  optimizedLabel: string;
  baselineMetrics: {
    latency: string;
    queriesOrCalls: string;
    payloadOrHitRate: string;
  };
  optimizedMetrics: {
    latency: string;
    queriesOrCalls: string;
    payloadOrHitRate: string;
  };
  baselineTrace: TraceStep[];
  optimizedTrace: TraceStep[];
}

const SCENARIOS: ScenarioConfig[] = [
  {
    id: "graphql",
    tabLabel: "GraphQL DataLoader",
    companyTag: "NetApp · REST → GraphQL",
    title: "DataLoader Batching & Resolver Caching",
    description:
      "Compare naive N+1 REST/GraphQL resolution against request-scoped DataLoader batching and resolver-level caching.",
    baselineLabel: "Naive N+1 Resolvers",
    optimizedLabel: "DataLoader + Cache",
    baselineMetrics: {
      latency: "184 ms",
      queriesOrCalls: "13 DB queries",
      payloadOrHitRate: "148 KB (-0%)",
    },
    optimizedMetrics: {
      latency: "42 ms",
      queriesOrCalls: "2 batched queries",
      payloadOrHitRate: "88 KB (-40%)",
    },
    baselineTrace: [
      { step: "GET /volumes?org=netapp", detail: "1 query returns 12 volume records", ms: 28, status: "warn" },
      { step: "Resolve volume[0..11].snapshots", detail: "12 sequential N+1 DB round-trips", ms: 124, status: "warn" },
      { step: "Serialize full REST DTOs", detail: "Unused nested metadata over-fetched", ms: 32, status: "warn" },
    ],
    optimizedTrace: [
      { step: "POST /graphql (VolumeFields)", detail: "Exact field selection trims 40% payload", ms: 6, status: "ok" },
      { step: "DataLoader.loadMany(volumeIds)", detail: "Coalesces 12 keys into 1 WHERE IN (...)", ms: 19, status: "ok" },
      { step: "Resolver Cache Hit (TTL 30s)", detail: "Metadata served from in-memory cache", ms: 17, status: "cached" },
    ],
  },
  {
    id: "redis",
    tabLabel: "Redis & SQL Views",
    companyTag: "FR8 · Logistics Pipeline",
    title: "PostgreSQL Materialized Views + Redis",
    description:
      "See how composite indexing, pre-aggregated materialized views, and Redis read-through caching cut query latency by 30%+.",
    baselineLabel: "Uncached Multi-Join SQL",
    optimizedLabel: "Indexed Views + Redis",
    baselineMetrics: {
      latency: "310 ms",
      queriesOrCalls: "6 table scans",
      payloadOrHitRate: "0% cache hit",
    },
    optimizedMetrics: {
      latency: "14 ms (hit) / 210 ms",
      queriesOrCalls: "1 indexed lookup",
      payloadOrHitRate: "94% cache hit",
    },
    baselineTrace: [
      { step: "JOIN trips, trucks, telecalls", detail: "Sequential scan on 1.2M dispatch rows", ms: 195, status: "warn" },
      { step: "GROUP BY hub_id, status", detail: "On-the-fly aggregation blocks pool", ms: 85, status: "warn" },
      { step: "Serialize JSON response", detail: "Repeated identically every 5 seconds", ms: 30, status: "warn" },
    ],
    optimizedTrace: [
      { step: "REDIS GET hub:summary:chn", detail: "Read-through cache lookup", ms: 3, status: "cached" },
      { step: "SELECT * FROM mv_hub_dispatch", detail: "Refreshed async via Kafka worker", ms: 8, status: "ok" },
      { step: "Return compressed payload", detail: "30%+ SQL latency drop on cold misses", ms: 3, status: "ok" },
    ],
  },
  {
    id: "webhook",
    tabLabel: "Idempotent Webhooks",
    companyTag: "CareValidate · 10+ Partners",
    title: "Transactional Webhook Event Engine",
    description:
      "Simulate duplicate partner retries and out-of-order callbacks guarded by HMAC verification and Redis idempotency keys.",
    baselineLabel: "Unprotected Handler",
    optimizedLabel: "Idempotent Event Engine",
    baselineMetrics: {
      latency: "210 ms",
      queriesOrCalls: "2x duplicate writes",
      payloadOrHitRate: "Race condition risk",
    },
    optimizedMetrics: {
      latency: "29 ms",
      queriesOrCalls: "1 atomic transition",
      payloadOrHitRate: "100% idempotent",
    },
    baselineTrace: [
      { step: "POST /webhooks/pharmacy-a", detail: "Direct DB update without lock", ms: 75, status: "warn" },
      { step: "Retry: POST /webhooks/pharmacy-a", detail: "Duplicate SMS & order state overwrite", ms: 90, status: "warn" },
      { step: "Out-of-order SHIPPED -> PENDING", detail: "Stale callback regresses order state", ms: 45, status: "warn" },
    ],
    optimizedTrace: [
      { step: "Verify HMAC-SHA256 + Timestamp", detail: "Rejects spoofed or expired payloads", ms: 4, status: "ok" },
      { step: "REDIS SETNX idem:evt_98421", detail: "Duplicate retry short-circuited (200 OK)", ms: 5, status: "cached" },
      { step: "PG TX + State Machine + Notify", detail: "Atomic transition & async notification", ms: 20, status: "ok" },
    ],
  },
];

export function ArchitectureShowcase() {
  const [activeId, setActiveId] = useState<ScenarioId>("graphql");
  const [mode, setMode] = useState<"baseline" | "optimized">("optimized");
  const [visibleSteps, setVisibleSteps] = useState<number>(3);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const trace = mode === "optimized" ? scenario.optimizedTrace : scenario.baselineTrace;
  const metrics = mode === "optimized" ? scenario.optimizedMetrics : scenario.baselineMetrics;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const runSimulation = (nextMode = mode) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setMode(nextMode);
    setVisibleSteps(0);
    setIsRunning(true);

    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      setVisibleSteps(step);
      if (step >= 3) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsRunning(false);
      }
    }, 260);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const nextIndex =
      e.key === "ArrowRight"
        ? (index + 1) % SCENARIOS.length
        : (index - 1 + SCENARIOS.length) % SCENARIOS.length;
    setActiveId(SCENARIOS[nextIndex].id);
    setVisibleSteps(3);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="border-b border-slate-800/80 bg-[#070b13]"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              Interactive System Design Lab
            </p>
            <h2
              id="architecture-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Simulated API &amp; Architecture Performance Showcase
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Inspect how I eliminate N+1 queries, cut SQL latency, and guarantee
              idempotent webhook processing in production.
            </p>
          </div>
        </div>

        <div className="mt-8 glass-panel overflow-hidden rounded-2xl">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800/90 bg-slate-950/60 px-4 py-3.5 sm:flex-row sm:items-center sm:px-6">
            <div
              role="tablist"
              aria-label="Architecture simulation scenarios"
              className="flex flex-wrap gap-2"
            >
              {SCENARIOS.map((item, idx) => {
                const selected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => {
                      setActiveId(item.id);
                      setVisibleSteps(3);
                    }}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      selected
                        ? "bg-sky-500/20 text-sky-300 ring-1 ring-sky-500/50"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/90 p-0.5">
                <button
                  type="button"
                  onClick={() => runSimulation("baseline")}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    mode === "baseline"
                      ? "bg-amber-500/20 text-amber-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {scenario.baselineLabel}
                </button>
                <button
                  type="button"
                  onClick={() => runSimulation("optimized")}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    mode === "optimized"
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {scenario.optimizedLabel}
                </button>
              </div>

              <button
                type="button"
                onClick={() => runSimulation(mode)}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <PlayIcon className="h-3 w-3" />
                {isRunning ? "Tracing..." : "Run Trace"}
              </button>
            </div>
          </div>

          <div
            role="tabpanel"
            id={`panel-${scenario.id}`}
            aria-labelledby={`tab-${scenario.id}`}
            className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-block rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-sky-400">
                  {scenario.companyTag}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {scenario.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {scenario.description}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <p className="font-mono text-[11px] text-slate-400">p95 Latency</p>
                  <p
                    className={`mt-1 font-mono text-sm font-bold ${
                      mode === "optimized" ? "text-emerald-400" : "text-amber-400"
                    }`}
                  >
                    {metrics.latency}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <p className="font-mono text-[11px] text-slate-400">DB / Ops</p>
                  <p className="mt-1 font-mono text-sm font-bold text-slate-100">
                    {metrics.queriesOrCalls}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                  <p className="font-mono text-[11px] text-slate-400">Efficiency</p>
                  <p
                    className={`mt-1 font-mono text-sm font-bold ${
                      mode === "optimized" ? "text-sky-400" : "text-slate-300"
                    }`}
                  >
                    {metrics.payloadOrHitRate}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#05080f] p-4 font-mono text-xs lg:col-span-7">
              <div className="mb-3 flex items-center justify-between border-b border-slate-800/80 pb-2 text-[11px] text-slate-400">
                <span>EXECUTION WATERFALL ({mode.toUpperCase()})</span>
                <span>{isRunning ? "streaming..." : "complete"}</span>
              </div>

              <div className="space-y-3" aria-live="polite">
                {trace.map((item, idx) => {
                  const shown = idx < visibleSteps;
                  const barWidth = Math.min(100, Math.max(12, Math.round((item.ms / 200) * 100)));
                  const badgeColor =
                    item.status === "warn"
                      ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                      : item.status === "cached"
                        ? "border-sky-500/40 bg-sky-500/10 text-sky-300"
                        : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300";
                  const barColor =
                    item.status === "warn"
                      ? "bg-amber-400/80"
                      : item.status === "cached"
                        ? "bg-sky-400/80"
                        : "bg-emerald-400/80";

                  return (
                    <div
                      key={`${scenario.id}-${mode}-${item.step}`}
                      className={`rounded-lg border border-slate-800/90 bg-slate-900/50 p-3 transition-opacity duration-200 ${
                        shown ? "opacity-100" : "opacity-25"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-slate-100">
                          {idx + 1}. {item.step}
                        </span>
                        <span className={`rounded px-2 py-0.5 text-[11px] border ${badgeColor}`}>
                          {item.ms} ms
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">{item.detail}</p>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                          style={{ width: shown ? `${barWidth}%` : "0%" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
