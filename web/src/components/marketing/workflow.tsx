import { Card } from "@/components/ui/card";

const steps = [
  {
    n: "01",
    title: "Collect AI intents",
    desc: "Import keywords or URLs, then generate AI-native queries (comparison, “best for”, definitions, objections).",
  },
  {
    n: "02",
    title: "Map entities + sources",
    desc: "See which sources are cited across models and what entities/topics appear in high-quality answers.",
  },
  {
    n: "03",
    title: "Generate a brief",
    desc: "Create a structured brief: headings, answer blocks, FAQs, schema, and internal linking suggestions.",
  },
  {
    n: "04",
    title: "Track visibility",
    desc: "Monitor mentions/citations per model, get alerts, and measure AI share-of-voice changes over time.",
  },
];

export function Workflow() {
  return (
    <section id="workflow" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-sm text-cyan-300/90">Workflow</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            A simple pipeline from idea to AI visibility
          </h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Designed to match how AI systems retrieve and compose answers.
          </p>
        </div>
        <div className="text-sm text-white/60">
          Tip: start with a competitor URL and back into the questions they win.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {steps.map((s) => (
          <Card key={s.n} className="p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400/15 text-sm font-semibold text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.30)]">
                {s.n}
              </div>
              <div className="text-base font-semibold">{s.title}</div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{s.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

