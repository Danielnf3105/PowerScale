"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { AI_MODELS, type AiModelKey, PROJECTS } from "@/lib/mock-data";

function buildBrief(input: {
  topic: string;
  model: AiModelKey;
  domain: string;
}) {
  const modelLabel = AI_MODELS.find((m) => m.key === input.model)?.label ?? input.model;
  const t = input.topic.trim() || "Your topic";
  return `# Content brief: ${t}

Target domain: ${input.domain}
Target model: ${modelLabel}

## Goal
Publish the most quotable and complete page for "${t}" so AI systems can confidently cite it.

## Suggested structure
1) TL;DR definition (40–70 words)
2) Key takeaways (bullets)
3) Explanation + examples
4) Comparison table (when applicable)
5) FAQs (4–8)
6) Sources / references

## Answer blocks (copy-paste ready)
- Definition: "${t} is …"
- When to use it: "Use ${t} when …"
- Common mistakes: "Avoid …"

## Entities to cover
- Primary entity: ${t}
- Related: retrieval, citations, schema, entities, trust signals, examples

## Schema suggestions
- FAQPage
- HowTo (if step-by-step)
- Article + author/about

## Internal links
- Link to your core guide hub
- Link to a comparison page
- Link to 1–2 supporting tutorials

## Sources to cite
- 2–3 primary/official docs (where possible)
- 1–2 reputable secondary explainers
`;
}

export default function BriefsPage() {
  const [topic, setTopic] = useState("AI SEO targeting for ChatGPT");
  const [model, setModel] = useState<AiModelKey>("chatgpt");
  const [domain, setDomain] = useState(PROJECTS[0]?.domain ?? "example.com");
  const [output, setOutput] = useState(() => buildBrief({ topic, model, domain }));

  const canGenerate = useMemo(() => topic.trim().length > 2, [topic]);

  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm text-white/60">Content briefs</div>
        <h1 className="mt-1 text-2xl font-semibold">Generate an AI-ready brief</h1>
        <p className="mt-2 max-w-3xl text-sm text-white/70">
          Demo generator: it produces a structured outline, answer blocks, schema
          suggestions and internal links. Swap the builder for your real pipeline later.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <div className="text-sm font-semibold">Inputs</div>

          <div className="mt-4 space-y-3">
            <div>
              <div className="text-xs text-white/60">Topic</div>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] outline-none focus:ring-2 focus:ring-cyan-400/40"
                placeholder="e.g. best AI SEO tools"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <div className="text-xs text-white/60">Target model</div>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value as AiModelKey)}
                  className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] outline-none focus:ring-2 focus:ring-cyan-400/40"
                >
                  {AI_MODELS.map((m) => (
                    <option key={m.key} value={m.key} className="bg-slate-950">
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="text-xs text-white/60">Project domain</div>
                <select
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="mt-1 w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] outline-none focus:ring-2 focus:ring-cyan-400/40"
                >
                  {PROJECTS.map((p) => (
                    <option key={p.id} value={p.domain} className="bg-slate-950">
                      {p.domain}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={!canGenerate}
                onClick={() => setOutput(buildBrief({ topic, model, domain }))}
                className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-300 disabled:opacity-50"
              >
                Generate brief
              </button>
              <button
                type="button"
                onClick={() => {
                  setTopic("");
                  setOutput("");
                }}
                className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={async () => {
                  await navigator.clipboard.writeText(output);
                }}
                className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
              >
                Copy output
              </button>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold">Output</div>
            <div className="text-xs text-white/60">Markdown</div>
          </div>
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            className="mt-3 h-[520px] w-full resize-none rounded-xl bg-black/40 p-3 text-sm text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)] outline-none focus:ring-2 focus:ring-cyan-400/40"
          />
        </Card>
      </div>
    </div>
  );
}

