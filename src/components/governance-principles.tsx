import { CheckCircle2 } from "lucide-react";

const principles = [
  "Humans remain accountable for regulated decisions.",
  "Agents cite sources and show reasoning artifacts where appropriate.",
  "Every high-impact workflow needs evaluation tests.",
  "Learning loops must be permissioned and auditable.",
  "Sensitive data access is role-based and purpose-limited.",
  "Model outputs are monitored for quality, bias, drift, and hallucination.",
  "Agent autonomy is bounded by risk tier.",
  "Approved improvements are versioned and reversible.",
  "Controls evolve with the workflow, not outside it.",
];

export function GovernancePrinciples() {
  return (
    <section id="governance" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
          Governance principles
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          Safety is not a constraint on compounding. It is the mechanism.
        </h2>
      </div>

      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {principles.map((principle) => (
          <div
            key={principle}
            className="flex items-start gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4 shadow-lg shadow-black/20"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            <p className="text-sm leading-7 text-zinc-200">{principle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
