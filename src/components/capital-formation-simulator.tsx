"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { BarChart3, Gauge, Layers3, Sparkles } from "lucide-react";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function CapitalFormationSimulator() {
  const [workflows, setWorkflows] = useState(6);
  const [reviewQuality, setReviewQuality] = useState(7);
  const [governance, setGovernance] = useState(8);
  const [reuseRate, setReuseRate] = useState(7);
  const [memoryQuality, setMemoryQuality] = useState(7);

  const model = useMemo(() => {
    const points = Array.from({ length: 10 }, (_, index) => {
      const t = index / 9;
      const governanceFactor = governance / 10;
      const reviewFactor = reviewQuality / 10;
      const reuseFactor = reuseRate / 10;
      const memoryFactor = memoryQuality / 10;
      const workflowFactor = workflows / 10;

      const token = clamp(
        14 + t * 72 * (0.25 + workflowFactor * 0.65) * (0.55 + governanceFactor * 0.6) * (0.6 + reuseFactor * 0.9),
        8,
        100,
      );
      const human = clamp(
        16 + t * 58 * (0.35 + reviewFactor * 0.5) * (0.45 + memoryFactor * 0.65) * (0.45 + governanceFactor * 0.45),
        10,
        96,
      );

      return { quarter: index + 1, token, human };
    });

    const final = points[points.length - 1];
    return {
      points,
      tokenFinal: final.token,
      humanFinal: final.human,
      score: Math.round((final.token + final.human) / 2),
    };
  }, [governance, memoryQuality, reuseRate, reviewQuality, workflows]);

  const inputs = [
    ["Workflows using agents", workflows, setWorkflows, 1, 12],
    ["Human review quality", reviewQuality, setReviewQuality, 1, 10],
    ["Governance maturity", governance, setGovernance, 1, 10],
    ["Reuse rate of approved skills", reuseRate, setReuseRate, 1, 10],
    ["Institutional memory quality", memoryQuality, setMemoryQuality, 1, 10],
  ] as const;

  return (
    <section id="simulator" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="space-y-6">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
              Capital formation simulator
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Illustrative compounding curves for token capital and human leverage.
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              This is a front-end-only model. It is not a forecast. It is a visual way
              to show why reuse, governance, and review quality matter.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 text-sm font-medium text-cyan-200/90">
                <Layers3 className="h-4 w-4" />
                Token capital accumulation
              </div>
              <p className="mt-3 text-3xl font-semibold text-white">{Math.round(model.tokenFinal)}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                How much reusable firm-owned capability the system has accumulated.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20">
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-200/90">
                <Gauge className="h-4 w-4" />
                Human leverage
              </div>
              <p className="mt-3 text-3xl font-semibold text-white">{Math.round(model.humanFinal)}</p>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                How much more effective people become when the loop works well.
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20">
            <div className="flex items-center gap-2 text-sm font-medium text-violet-200/90">
              <Sparkles className="h-4 w-4" />
              Drivers
            </div>
            <div className="mt-4 space-y-4">
              {inputs.map(([label, value, setValue, min, max]) => (
                <label key={label} className="block">
                  <div className="mb-2 flex items-center justify-between gap-4 text-sm text-zinc-200">
                    <span>{label}</span>
                    <span className="font-mono text-xs text-zinc-400">{value as number}</span>
                  </div>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    value={value as number}
                    onChange={(event) => setValue(Number(event.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-cyan-300"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.2),rgba(2,6,23,0.95))] p-6 shadow-2xl shadow-black/30"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                Compounding curve
              </p>
              <p className="mt-2 text-xl font-semibold text-white">Token capital and human leverage over time</p>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              Illustrative model
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-[1.4rem] border border-white/10 bg-slate-950/55 p-4">
            <svg viewBox="0 0 720 360" className="h-auto w-full">
              <defs>
                <linearGradient id="tokenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#67e8f9" />
                  <stop offset="100%" stopColor="#818cf8" />
                </linearGradient>
                <linearGradient id="humanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#86efac" />
                  <stop offset="100%" stopColor="#22c55e" />
                </linearGradient>
              </defs>
              {Array.from({ length: 5 }).map((_, index) => (
                <line
                  key={index}
                  x1="60"
                  x2="680"
                  y1={70 + index * 60}
                  y2={70 + index * 60}
                  stroke="rgba(255,255,255,0.08)"
                />
              ))}
              {Array.from({ length: 9 }).map((_, index) => (
                <line
                  key={index}
                  y1="50"
                  y2="310"
                  x1={80 + index * 70}
                  x2={80 + index * 70}
                  stroke="rgba(255,255,255,0.06)"
                />
              ))}

              <path
                d={model.points
                  .map((point, index) => {
                    const x = 60 + (index * 620) / 9;
                    const y = 300 - ((point.token - 8) / 92) * 240;
                    return `${index === 0 ? "M" : "L"}${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="url(#tokenGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={model.points
                  .map((point, index) => {
                    const x = 60 + (index * 620) / 9;
                    const y = 300 - ((point.human - 10) / 86) * 240;
                    return `${index === 0 ? "M" : "L"}${x},${y}`;
                  })
                  .join(" ")}
                fill="none"
                stroke="url(#humanGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="10 8"
              />

              {model.points.map((point, index) => {
                const x = 60 + (index * 620) / 9;
                const tokenY = 300 - ((point.token - 8) / 92) * 240;
                const humanY = 300 - ((point.human - 10) / 86) * 240;
                return (
                  <g key={point.quarter}>
                    <circle cx={x} cy={tokenY} r="5" fill="#67e8f9" />
                    <circle cx={x} cy={humanY} r="5" fill="#86efac" />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-cyan-300/10 bg-cyan-300/5 p-4 text-sm leading-7 text-zinc-200">
              Token capital grows when the firm reuses approved skills, captures traces,
              and standardises workflows.
            </div>
            <div className="rounded-2xl border border-emerald-300/10 bg-emerald-300/5 p-4 text-sm leading-7 text-zinc-200">
              Human leverage grows when review quality, governance, and memory quality
              improve together.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
