import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-16 h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:items-center">
        <div>
          <Badge className="mb-5">Built for the AI answer era</Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
            Rank inside ChatGPT, Claude, DeepSeek, Grok — not just Google.
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/75">
            PowerScale helps you discover what AI systems cite, structure pages to
            be quotable, and track “AI share of voice” across models. Ship content
            briefs, schema, and internal links tuned for AI retrieval.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink href="/dashboard/batches/generate" size="lg">
              Open demo dashboard
            </ButtonLink>
            <ButtonLink href="#workflow" variant="secondary" size="lg">
              See workflow
            </ButtonLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs text-white/60">
            <span className="rounded-full bg-white/5 px-3 py-1">
              AI query mining
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1">
              Citation/mention tracking
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1">
              Briefs + outlines
            </span>
            <span className="rounded-full bg-white/5 px-3 py-1">
              Schema generator
            </span>
          </div>
        </div>

        <Card className="relative p-4">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-transparent to-fuchsia-500/10" />
          <div className="relative rounded-xl bg-black/40 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">AI Visibility</div>
              <div className="text-xs text-white/60">Last 7 days</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Metric label="ChatGPT" value="42%" trend="+6" />
              <Metric label="Claude" value="31%" trend="+2" />
              <Metric label="DeepSeek" value="19%" trend="+4" />
            </div>
            <div className="mt-4 rounded-xl bg-white/5 p-3">
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>Top cited pages</span>
                <span className="text-white/50">This week</span>
              </div>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="flex items-center justify-between">
                  <span className="truncate text-white/85">
                    /guides/ai-seo/citations
                  </span>
                  <span className="text-white/60">28 cites</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="truncate text-white/85">
                    /compare/chatgpt-vs-claude
                  </span>
                  <span className="text-white/60">17 cites</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="truncate text-white/85">/pricing</span>
                  <span className="text-white/60">11 cites</span>
                </li>
              </ul>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Suggested entities</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["E‑E‑A‑T", "Schema.org", "RAG", "Embeddings"].map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/6 px-2 py-1 text-[11px] text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <div className="text-xs text-white/60">Quick actions</div>
                <div className="mt-2 space-y-2">
                  <div className="rounded-lg bg-white/6 px-3 py-2 text-xs text-white/80">
                    Generate content brief
                  </div>
                  <div className="rounded-lg bg-white/6 px-3 py-2 text-xs text-white/80">
                    Create FAQ schema
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  const isUp = trend.startsWith("+");
  return (
    <div className="rounded-xl bg-white/5 p-3">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 flex items-baseline justify-between">
        <div className="text-xl font-semibold">{value}</div>
        <div className={isUp ? "text-xs text-cyan-300" : "text-xs text-rose-300"}>
          {trend}
        </div>
      </div>
    </div>
  );
}

