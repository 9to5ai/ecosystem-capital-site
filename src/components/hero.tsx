import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { EcosystemLoopDiagram } from "./ecosystem-loop-diagram";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-6 sm:pt-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-10 lg:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.26),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(34,197,94,0.08),transparent_30%)]" />
          <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 shadow-lg shadow-black/20">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                Executive strategy for financial services AI operating models
              </div>

              <div className="space-y-5">
                <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-7xl lg:leading-[0.95]">
                  The next competitive moat is a learning loop.
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-zinc-300 sm:text-xl">
                  Firms of the future will compound human capital and token capital
                  through governed AI ecosystems — turning every workflow, decision,
                  review, and customer interaction into reusable institutional
                  capability.
                </p>
                <p className="max-w-3xl text-sm leading-7 text-zinc-400 sm:text-base">
                  AI transformation is not about replacing people with models. It is
                  about building governed learning systems where human expertise and
                  AI capability compound together.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#capital-loop"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-slate-950 transition hover:bg-zinc-200"
                >
                  Explore the Ecosystem
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#examples"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10"
                >
                  See Financial Services Examples
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Token capital", "Reusable AI capability that the firm owns and improves."],
                  ["Human capital", "Judgment, accountability, and domain expertise."],
                  ["Ecosystem capital", "Governance, data access, memory, and feedback loops."],
                ].map(([title, body]) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/10 bg-slate-950/45 p-4 backdrop-blur"
                  >
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                      <ShieldCheck className="h-4 w-4 text-emerald-300" />
                      {title}
                    </div>
                    <p className="text-sm leading-6 text-zinc-400">{body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:pl-6">
              <EcosystemLoopDiagram />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
