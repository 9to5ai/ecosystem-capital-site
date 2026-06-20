"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Clock3, Layers3, RefreshCw, Shield, Workflow } from "lucide-react";

const nodes = [
  { label: "Human expertise", icon: BrainCircuit, angle: -90 },
  { label: "AI agents", icon: Workflow, angle: -30 },
  { label: "Execution", icon: RefreshCw, angle: 30 },
  { label: "Governance", icon: Shield, angle: 90 },
  { label: "Memory & skills", icon: Layers3, angle: 150 },
  { label: "Better decisions", icon: Clock3, angle: 210 },
];

export function EcosystemLoopDiagram() {
  return (
    <div className="relative aspect-square w-full max-w-[32rem]">
      <motion.div
        className="absolute inset-4 rounded-full border border-cyan-300/20 bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_55%)]"
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border border-white/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_30px_rgba(103,232,249,0.9)]" />
      </motion.div>
      <div className="absolute inset-14 rounded-full border border-white/10 bg-slate-950/70 shadow-2xl shadow-black/60" />
      <div className="absolute inset-[6.5rem] rounded-full border border-dashed border-white/10" />

      <motion.div
        className="absolute inset-[8.25rem] flex items-center justify-center rounded-full border border-white/10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.16),rgba(2,6,23,0.95))] px-10 text-center shadow-2xl shadow-black/50"
        animate={{ boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 40px rgba(56,189,248,0.12)", "0 0 0 rgba(0,0,0,0)"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.34em] text-cyan-200/80">Compounding loop</p>
          <p className="mt-3 text-xl font-semibold text-white">Human + token capital</p>
          <p className="mt-3 text-sm leading-6 text-zinc-300">
            Each pass leaves behind reusable capability.
          </p>
        </div>
      </motion.div>

      {nodes.map(({ label, icon: Icon, angle }, index) => {
        const radius = 42;
        const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
        const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

        return (
          <motion.div
            key={label}
            className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-3 text-center shadow-xl shadow-black/40 backdrop-blur-md"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.6 }}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
              <Icon className="h-5 w-5" />
            </div>
            <p className="max-w-[6.5rem] text-[11px] font-medium leading-4 text-zinc-200">
              {label}
            </p>
          </motion.div>
        );
      })}

      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="loopStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(125,211,252,0.2)" />
            <stop offset="50%" stopColor="rgba(129,140,248,0.95)" />
            <stop offset="100%" stopColor="rgba(34,197,94,0.35)" />
          </linearGradient>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="43"
          fill="none"
          stroke="url(#loopStroke)"
          strokeWidth="0.8"
          strokeDasharray="3 2"
          opacity="0.9"
        />
        <path
          d="M50 7 a43 43 0 1 1 -0.1 0"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
