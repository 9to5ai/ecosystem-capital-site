import Link from "next/link";
import { ArrowRight, Compass, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { Hero } from "@/components/hero";
import { CapitalCards } from "@/components/capital-cards";
import { FinancialServicesUseCases } from "@/components/financial-services-use-cases";
import { AgentArchitectureDiagram } from "@/components/agent-architecture-diagram";
import { HermesPatternSection } from "@/components/hermes-pattern-section";
import { CapitalFormationSimulator } from "@/components/capital-formation-simulator";
import { GovernancePrinciples } from "@/components/governance-principles";
import { MaturityModel } from "@/components/maturity-model";
import { FinalCTA } from "@/components/final-cta";
import { SiteFooter } from "@/components/site-footer";

const navItems = [
  ["Vision", "#vision"],
  ["Capital Loop", "#capital-loop"],
  ["Examples", "#examples"],
  ["Architecture", "#architecture"],
  ["Governance", "#governance"],
  ["Simulator", "#simulator"],
  ["Operating Model", "#operating-model"],
];

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <Link href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-200 shadow-lg shadow-black/20">
              <Layers3 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">The Firm of the Future</p>
              <p className="text-xs text-zinc-400">Token capital • AI capital • ecosystems</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 text-sm text-zinc-300 lg:flex">
            {navItems.map(([label, href]) => (
              <Link key={label} href={href} className="transition hover:text-white">
                {label}
              </Link>
            ))}
          </nav>

          <Link
            href="#cta"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-zinc-200"
          >
            Design the Loop
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div id="top">
        <Hero />
      </div>

      <section id="capital-loop" className="mx-auto max-w-7xl px-6 pt-6 lg:px-8">
        <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-3">
          {[
            [Compass, "Human Capital", "Judgment and accountability are the source of quality."],
            [Sparkles, "Token Capital", "Reusable capability accumulates inside the firm."],
            [ShieldCheck, "Ecosystem Capital", "Governance and data architecture make compounding safe."],
          ].map(([Icon, title, body]) => (
            <div key={title as string} className="rounded-[1.35rem] border border-white/10 bg-slate-950/45 p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title as string}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-300">{body as string}</p>
            </div>
          ))}
        </div>
      </section>

      <CapitalCards />
      <FinancialServicesUseCases />
      <HermesPatternSection />
      <AgentArchitectureDiagram />
      <CapitalFormationSimulator />
      <GovernancePrinciples />
      <MaturityModel />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
