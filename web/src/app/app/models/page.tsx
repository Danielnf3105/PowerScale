"use client";

import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { AI_MODELS, type AiModelKey } from "@/lib/mock-data";

type RuleKey =
  | "include_definitions"
  | "add_faq_schema"
  | "add_tables"
  | "cite_sources"
  | "add_internal_links"
  | "entity_coverage";

const RULES: Array<{ key: RuleKey; label: string; desc: string }> = [
  {
    key: "include_definitions",
    label: "Definition block",
    desc: "Add a short definition/high-level answer near the top.",
  },
  { key: "add_faq_schema", label: "FAQ + schema", desc: "FAQ section and JSON-LD." },
  { key: "add_tables", label: "Tables", desc: "Use comparison tables where relevant." },
  { key: "cite_sources", label: "Citations", desc: "Link to reputable sources and references." },
  {
    key: "add_internal_links",
    label: "Internal links",
    desc: "Add links to supporting pages and category hubs.",
  },
  {
    key: "entity_coverage",
    label: "Entity coverage",
    desc: "Include key entities/topics common in winning answers.",
  },
];

export default function ModelTargetingPage() {
  const initial = useMemo(() => {
    const base: Record<AiModelKey, Record<RuleKey, boolean>> = {
      chatgpt: {
        include_definitions: true,
        add_faq_schema: true,
        add_tables: true,
        cite_sources: true,
        add_internal_links: true,
        entity_coverage: true,
      },
      claude: {
        include_definitions: true,
        add_faq_schema: false,
        add_tables: false,
        cite_sources: true,
        add_internal_links: true,
        entity_coverage: true,
      },
      grok: {
        include_definitions: true,
        add_faq_schema: false,
        add_tables: true,
        cite_sources: true,
        add_internal_links: false,
        entity_coverage: true,
      },
      deepseek: {
        include_definitions: false,
        add_faq_schema: false,
        add_tables: true,
        cite_sources: true,
        add_internal_links: true,
        entity_coverage: true,
      },
    };
    return base;
  }, []);

  const [rules, setRules] = useState(initial);

  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm text-white/60">Model targeting</div>
        <h1 className="mt-1 text-2xl font-semibold">Per-AI optimization rules</h1>
        <p className="mt-2 max-w-3xl text-sm text-white/70">
          This is the “extra feature” module: configure what your briefs and audits
          should enforce per model. Hook it to your brief generator / QA pipeline later.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {AI_MODELS.map((m) => (
          <Card key={m.key} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-lg font-semibold">{m.label}</div>
                <div className="mt-1 text-sm text-white/65">{m.focus}</div>
              </div>
              <button
                className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
                onClick={() => setRules((prev) => ({ ...prev, [m.key]: initial[m.key] }))}
                type="button"
              >
                Reset
              </button>
            </div>

            <div className="mt-4 space-y-2">
              {RULES.map((r) => (
                <label
                  key={r.key}
                  className="flex cursor-pointer items-start gap-3 rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] hover:bg-white/6"
                >
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-cyan-300"
                    checked={rules[m.key][r.key]}
                    onChange={(e) =>
                      setRules((prev) => ({
                        ...prev,
                        [m.key]: { ...prev[m.key], [r.key]: e.target.checked },
                      }))
                    }
                  />
                  <div>
                    <div className="text-sm font-semibold">{r.label}</div>
                    <div className="mt-0.5 text-sm text-white/65">{r.desc}</div>
                  </div>
                </label>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

