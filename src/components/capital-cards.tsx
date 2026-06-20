import { ArrowUpRight, Network, ShieldCheck, UserRound } from "lucide-react";

const cards = [
  {
    title: "Human Capital",
    icon: UserRound,
    body: "Judgment, accountability, tacit expertise, customer context, ethics, and regulatory awareness.",
  },
  {
    title: "Token Capital",
    icon: ArrowUpRight,
    body: "Agents, memories, tools, skills, traces, decision patterns, knowledge graphs, and reusable reasoning assets.",
  },
  {
    title: "Ecosystem Capital",
    icon: Network,
    body: "Governance, data permissions, evaluations, auditability, operating model, controls, incentives, and partner design.",
  },
];

export function CapitalCards() {
  return (
    <section id="vision" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
          From adoption to capital formation
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          AI is not just a tool. It is a capital formation system.
        </h2>
        <p className="mt-4 text-lg leading-8 text-zinc-300">
          Most firms stop at the chatbot or the productivity feature. The ecosystem
          approach asks a different question: what durable capability did we create
          after the work was done?
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {cards.map(({ title, icon: Icon, body }) => (
          <article
            key={title}
            className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 shadow-lg shadow-black/20 backdrop-blur-xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/15 to-indigo-400/15 text-cyan-200">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-300">{body}</p>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded-[1.75rem] border border-emerald-400/15 bg-emerald-400/5 p-5 text-sm leading-7 text-emerald-100/90">
        Every well-designed AI workflow should leave behind reusable assets: better
        prompts, stronger controls, richer knowledge, evaluated outputs, decision
        traces, improved agent skills, and clearer human judgment.
      </div>
    </section>
  );
}
