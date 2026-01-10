import { Card } from "@/components/ui/card";

const faqs = [
  {
    q: "Is this “SEO for ChatGPT” real?",
    a: "AI systems often retrieve sources (web pages, docs) and then compose answers. If your pages are structured, comprehensive, and easy to quote, you’re more likely to be used as a source.",
  },
  {
    q: "What’s different from classic SEO tools?",
    a: "Instead of only ranking positions, we focus on AI mentions/citations, entity coverage, answer blocks, and model-specific patterns.",
  },
  {
    q: "Do you connect to the real models?",
    a: "This repo ships a demo UI with mock data. You can plug in your own data collectors (SERP, crawling, model queries, logs) later.",
  },
  {
    q: "Can I add competitor monitoring and alerts?",
    a: "Yes — the dashboard includes a monitoring section with the UI patterns in place to add alerts, scheduled runs, and notifications.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8">
        <div className="text-sm text-cyan-300/90">FAQ</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
          Common questions
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {faqs.map((f) => (
          <Card key={f.q} className="p-5">
            <div className="text-base font-semibold">{f.q}</div>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{f.a}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

