import { ArrowRightLeft, Database, GitBranch, Layers3, ShieldCheck, Users } from "lucide-react";

const layers = [
  {
    title: "User and workflow layer",
    icon: Users,
    body: "Bankers, analysts, advisers, investigators, risk owners, compliance teams, and executives.",
  },
  {
    title: "Agent orchestration layer",
    icon: GitBranch,
    body: "Specialist agents for credit, AML, advice, risk, regulatory change, complaints, cyber, and operations.",
  },
  {
    title: "Tool and data access layer",
    icon: Database,
    body: "Document retrieval, policy search, CRM, core banking, transaction monitoring, case management, GRC systems, knowledge graphs, and market data.",
  },
  {
    title: "Memory and skill layer",
    icon: Layers3,
    body: "Approved memories, reusable prompts, workflow traces, decision patterns, playbooks, learned skills, and evaluation sets.",
  },
  {
    title: "Governance and control layer",
    icon: ShieldCheck,
    body: "Human approval, permissions, audit trails, source attribution, model risk controls, privacy controls, policy versioning, red teaming, and drift monitoring.",
  },
  {
    title: "Measurement layer",
    icon: ArrowRightLeft,
    body: "Productivity, quality, risk reduction, cycle time, rework reduction, customer outcomes, compliance findings, control effectiveness, and capability uplift.",
  },
];

export function AgentArchitectureDiagram() {
  return (
    <section id="architecture" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
          Technical architecture
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          A governed stack for token capital formation.
        </h2>
        <p className="mt-4 text-lg leading-8 text-zinc-300">
          The architecture is deliberately layered. It gives firms freedom to build,
          while keeping accountability, privacy, and auditability intact.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          {layers.map((layer, index) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20 backdrop-blur-xl"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-300 via-indigo-400 to-emerald-300" />
                <div className="pl-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                          {index + 1}
                        </span>
                        <Icon className="h-5 w-5 text-cyan-200" />
                        <h3 className="text-lg font-semibold text-white">{layer.title}</h3>
                      </div>
                      <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-300">
                        {layer.body}
                      </p>
                    </div>
                    <div className="hidden h-12 w-12 rounded-2xl border border-white/10 bg-white/5 lg:block" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="rounded-[1.6rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),rgba(2,6,23,0.92))] p-6 shadow-2xl shadow-black/30">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
            Enterprise principle
          </p>
          <p className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white">
            Autonomy is bounded by risk tier.
          </p>
          <p className="mt-4 text-sm leading-7 text-zinc-300">
            The right question is not whether agents can act. It is where they can act,
            under what controls, with what data, and with which human approvals.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm leading-7 text-zinc-200">
            Regulated firms should not allow unconstrained self-learning in production.
            Learning must be governed, evaluated, permissioned, auditable, and
            reversible.
          </div>
        </aside>
      </div>
    </section>
  );
}
