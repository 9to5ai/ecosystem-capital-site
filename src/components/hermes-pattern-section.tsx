import { BookMarked, BrainCog, History, Shield, Sparkles } from "lucide-react";

const points = [
  {
    icon: History,
    title: "Memory",
    body: "Agents remember prior work so quality improves across sessions and cases.",
  },
  {
    icon: BookMarked,
    title: "Skills",
    body: "Reusable skills become governed playbooks, not one-off prompts.",
  },
  {
    icon: Sparkles,
    title: "Learning during use",
    body: "The agent improves its workflow assets as it performs work.",
  },
  {
    icon: BrainCog,
    title: "Context awareness",
    body: "Searchable traces and firm context let the system behave consistently.",
  },
  {
    icon: Shield,
    title: "Bounded autonomy",
    body: "Improvements are approved, evaluated, permissioned, and reversible.",
  },
];

export function HermesPatternSection() {
  return (
    <section id="hermes" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
            What self-learning agents teach us
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
            Memory, skills, and traces are the raw material of institutional learning.
          </h2>
          <p className="mt-4 text-lg leading-8 text-zinc-300">
            A Hermes-style agent pattern is valuable because it shows how capability can
            compound over time when systems can remember prior work, create reusable
            skills, improve those skills during use, search history, and persist
            knowledge across sessions.
          </p>
          <div className="mt-6 rounded-[1.5rem] border border-amber-400/15 bg-amber-400/5 p-5 text-sm leading-7 text-amber-100/90">
            In regulated firms, that pattern must be translated into enterprise terms:
            personal memory becomes role-based institutional memory; agent skills become
            governed workflow playbooks; chat history becomes approved decision traces;
            self-improvement becomes controlled improvement through evaluation, approval,
            and model risk management.
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {points.map(({ icon: Icon, title, body }, index) => (
            <div
              key={title}
              className={`rounded-[1.5rem] border border-white/10 p-5 shadow-lg shadow-black/20 backdrop-blur-xl ${index === 4 ? "sm:col-span-2" : "bg-white/[0.04]"}`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-300">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
