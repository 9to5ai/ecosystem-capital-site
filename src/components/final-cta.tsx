import { ArrowRight, MailCheck } from "lucide-react";
import Link from "next/link";

export function FinalCTA() {
  return (
    <section id="cta" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.24),rgba(2,6,23,0.96))] p-8 shadow-2xl shadow-black/30 sm:p-10 lg:p-12">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent,rgba(255,255,255,0.03),transparent)]" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
              Closing thought
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              The question is no longer: which model should we use?
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-300">
              The better question is: what learning system are we building around our
              people, data, controls, and workflows?
            </p>
            <p className="mt-4 text-sm leading-7 text-zinc-400">
              Human capital compounds when people learn. Token capital compounds when
              systems learn. The firm of the future is where both happen together —
              safely, visibly, and repeatedly.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Link
              href="#vision"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-zinc-200"
            >
              Design the Learning Loop
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#governance"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
            >
              <MailCheck className="h-4 w-4" />
              Review the Governance Principles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
