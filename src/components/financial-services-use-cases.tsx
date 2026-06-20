import {
  AlertTriangle,
  FileText,
  Gauge,
  Handshake,
  Scale,
  ShieldAlert,
  TrendingUp,
  Workflow,
} from "lucide-react";

const cases = [
  {
    id: "A",
    title: "Commercial credit memo co-pilot",
    business: "Relationship managers and credit analysts spend hours gathering borrower data, mapping policy exceptions, and writing risk commentary.",
    human: [
      "Credit judgment",
      "Borrower context",
      "Industry knowledge",
      "Risk appetite interpretation",
      "Escalation judgment",
    ],
    token: [
      "Borrower analysis patterns",
      "Policy retrieval logic",
      "Covenant prompts",
      "Exception playbooks",
      "Evaluation tests for memo quality",
    ],
    workflow: [
      "User uploads financials, facility terms, security package, industry data, and prior correspondence.",
      "Agent retrieves policy, risk appetite statements, sector overlays, prior similar transactions, and covenant templates.",
      "Agent drafts the credit memo with source-linked sections and flags missing data, exceptions, concentration issues, and conditions precedent.",
      "Credit analyst edits, records final rationale, and approved reasoning patterns are captured for reuse.",
    ],
    controls: [
      "Human approval required.",
      "No autonomous credit approval.",
      "Full audit trail and source citations.",
      "Policy versioning and sensitive-data permissions.",
    ],
    improvement: "Over time, the firm builds better reusable credit intelligence across industries, borrower types, collateral structures, and risk appetite decisions.",
    icon: Handshake,
  },
  {
    id: "B",
    title: "AML alert triage and investigation agent",
    business: "AML teams face high false-positive volumes and inconsistent investigation narratives.",
    human: [
      "Investigative intuition",
      "Typology knowledge",
      "Regulatory judgment",
      "Escalation decisions",
      "Suspicious matter assessment",
    ],
    token: [
      "Typology detection patterns",
      "Investigation narrative templates",
      "Customer risk context",
      "Red-flag libraries",
      "Disposition rationale",
    ],
    workflow: [
      "Agent ingests the alert, customer profile, KYC file, historical activity, sanctions results, and typology rules.",
      "Agent summarises why the alert fired and compares behaviour against customer expectations.",
      "Agent checks known red flags and similar cases, then drafts an investigation narrative and suggested disposition.",
      "Investigator approves, edits, escalates, or rejects; outcomes feed typology memory and test sets.",
    ],
    controls: [
      "No autonomous suspicious matter filing.",
      "Human investigator remains accountable.",
      "All source evidence preserved.",
      "Bias, hallucination, and over-reliance are monitored.",
    ],
    improvement: "The institution builds a living library of typologies, false-positive learnings, and regulator-ready rationale.",
    icon: ShieldAlert,
  },
  {
    id: "C",
    title: "Financial advice suitability review agent",
    business: "Advisers and compliance teams must ensure advice is suitable, documented, and aligned to policy.",
    human: [
      "Fiduciary judgment",
      "Goals and trade-offs",
      "Risk tolerance",
      "Vulnerable-customer context",
      "Accountability",
    ],
    token: [
      "Suitability checklists",
      "Advice quality patterns",
      "Product comparison logic",
      "Review rules",
      "Remediation patterns",
    ],
    workflow: [
      "Agent reviews fact-find, goals, financial position, risk profile, product recommendation, fees, and advice documents.",
      "Agent maps advice against obligations and flags gaps, inconsistencies, affordability concerns, or unclear rationale.",
      "Adviser or reviewer resolves issues and records the final decision.",
      "Recurring review findings improve future drafting and review support.",
    ],
    controls: [
      "No direct client advice without adviser review.",
      "Mandatory human sign-off and explainable flags.",
      "Evidence links, sampling, and record retention.",
    ],
    improvement: "The firm builds a compounding advice-quality system that reduces repeat errors and improves documentation consistency.",
    icon: Scale,
  },
  {
    id: "D",
    title: "Operational risk and control self-assessment agent",
    business: "Static risk and control self-assessments quickly drift away from live incidents, audit findings, and process changes.",
    human: [
      "Process knowledge",
      "Risk judgment",
      "Control design expertise",
      "Audit experience",
      "Accountability",
    ],
    token: [
      "Control libraries",
      "Incident-to-control maps",
      "Risk taxonomy embeddings",
      "Control-test scripts",
      "Remediation playbooks",
    ],
    workflow: [
      "Agent monitors incidents, audit issues, control results, policy changes, process maps, and external risk signals.",
      "Agent identifies weakening controls, proposes new descriptions, test steps, KRIs, and remediation actions.",
      "Risk owner reviews and approves changes.",
      "Approved changes update the control knowledge base and future test scripts.",
    ],
    controls: [
      "No automatic control ratings without owner approval.",
      "Version-controlled taxonomy and audit trail.",
      "Segregation of duties for approval.",
    ],
    improvement: "Risk management becomes dynamic and evidence-based instead of annual and static.",
    icon: Gauge,
  },
  {
    id: "E",
    title: "Regulatory change horizon-scanning agent",
    business: "Firms struggle to interpret new obligations, map them to policies, and coordinate implementation.",
    human: [
      "Legal interpretation",
      "Regulatory judgment",
      "Policy ownership",
      "Business context",
      "Implementation prioritisation",
    ],
    token: [
      "Obligation maps",
      "Impact patterns",
      "Jurisdiction comparison logic",
      "Implementation checklists",
      "Board reporting templates",
    ],
    workflow: [
      "Agent monitors approved sources and consultation papers.",
      "Agent summarises obligations, compares them with internal policies, and identifies impacted products, processes, controls, systems, and owners.",
      "Agent drafts an impact assessment and roadmap.",
      "Legal, compliance, and business owners validate interpretation; the result becomes reusable playbook material.",
    ],
    controls: [
      "Legal review required.",
      "Source-linked summaries, jurisdiction tags, and version control.",
      "No unsupervised regulatory interpretation used as final advice.",
    ],
    improvement: "The firm develops institutional memory for how regulatory changes translate into controls, policies, and execution plans.",
    icon: FileText,
  },
];

export function FinancialServicesUseCases() {
  return (
    <section id="examples" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-200/80">
          Financial services examples
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
          Real workflows. Real controls. Real compounding.
        </h2>
        <p className="mt-4 text-lg leading-8 text-zinc-300">
          The ecosystem approach is practical. It works where risk, compliance,
          customer impact, and auditability matter most.
        </p>
      </div>

      <div className="mt-8 space-y-6">
        {cases.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.id}
              className="overflow-hidden rounded-[1.85rem] border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20 backdrop-blur-xl"
            >
              <div className="border-b border-white/10 px-6 py-6 sm:px-8">
                <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-300">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 font-semibold text-white">
                    {item.id}
                  </span>
                  <Icon className="h-4 w-4 text-cyan-200" />
                  <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.title}</h3>
                </div>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-zinc-300 sm:text-base">
                  <span className="font-medium text-white">Business problem: </span>
                  {item.business}
                </p>
              </div>

              <div className="grid gap-0 lg:grid-cols-2">
                <div className="border-b border-white/10 p-6 lg:border-b-0 lg:border-r lg:p-8">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-200/80">
                    Human capital involved
                  </h4>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-200">
                    {item.human.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-violet-200/80">
                    Token capital created
                  </h4>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-200">
                    {item.token.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="grid gap-5">
                    <div>
                      <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">
                        <Workflow className="h-4 w-4" />
                        Technical workflow
                      </h4>
                      <ol className="mt-4 space-y-3 text-sm leading-7 text-zinc-200">
                        {item.workflow.map((step, index) => (
                          <li key={step} className="flex gap-3">
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[11px] font-medium text-white">
                              {index + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-amber-200/80">
                        <AlertTriangle className="h-4 w-4" />
                        Controls and governance
                      </h4>
                      <ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-200">
                        {item.controls.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-300" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                      <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200/80">
                        <TrendingUp className="h-4 w-4" />
                        What improves over time
                      </h4>
                      <p className="mt-3 text-sm leading-7 text-zinc-300">{item.improvement}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
