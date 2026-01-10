import { Card } from "@/components/ui/card";

const features = [
  {
    title: "AI query mining",
    desc: "Discover the questions users ask inside AI tools — and how those answers are assembled.",
  },
  {
    title: "Citation-ready structure",
    desc: "Turn pages into quotable sources: clear sections, definitions, FAQs, tables and entity coverage.",
  },
  {
    title: "Model targeting presets",
    desc: "Tune content for ChatGPT, Claude, DeepSeek, Grok and more with per-model priorities and checks.",
  },
  {
    title: "Entity + schema tooling",
    desc: "Generate FAQ/HowTo/Product schema and track entity coverage vs your competitors.",
  },
  {
    title: "AI share of voice tracking",
    desc: "Monitor mentions/citations over time and get alerts when competitors start getting cited.",
  },
  {
    title: "Briefs, outlines, internal links",
    desc: "Ship content briefs with headings, sources, link suggestions, and “answer blocks” for RAG.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8">
        <div className="text-sm text-cyan-300/90">Features</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
          Everything you need to optimize for AI answers
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          A clean workflow for “AI SEO” — from discovery to publish to monitoring.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title} className="p-5">
            <div className="text-base font-semibold">{f.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{f.desc}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

