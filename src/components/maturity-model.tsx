const levels = [
  ["Level 1", "Tool use", "People use generic AI tools individually."],
  ["Level 2", "Workflow augmentation", "Agents support specific repeatable workflows."],
  ["Level 3", "Governed reuse", "Prompts, outputs, controls, and examples become reusable assets."],
  ["Level 4", "Institutional learning", "The firm captures decision traces, review outcomes, and approved reasoning patterns."],
  ["Level 5", "Ecosystem advantage", "Human capital and token capital compound across teams, products, controls, and customer journeys."],
] as const;

export function MaturityModel() {
  return (
    <section id="operating-model" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
          Operating model
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          From pilots to compounding capability.
        </h2>
      </div>

      <div className="mt-8 grid gap-4">
        {levels.map(([level, title, body], index) => (
          <div
            key={level}
            className="grid gap-4 rounded-[1.45rem] border border-white/10 bg-white/[0.04] p-5 shadow-lg shadow-black/20 md:grid-cols-[160px_220px_1fr] md:items-center"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
              {level}
            </div>
            <div className="text-lg font-semibold text-white">{title}</div>
            <p className="text-sm leading-7 text-zinc-300">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
