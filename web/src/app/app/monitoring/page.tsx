import { Card } from "@/components/ui/card";
import { AI_MODELS, PROJECTS } from "@/lib/mock-data";

export default function MonitoringPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="text-sm text-white/60">Monitoring</div>
        <h1 className="mt-1 text-2xl font-semibold">Alerts + AI share of voice</h1>
        <p className="mt-2 max-w-3xl text-sm text-white/70">
          This is the “track it over time” module. Plug in scheduled runs, real model
          queries, and notifications (email/webhook) when you’re ready.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/60">AI share of voice</div>
              <div className="mt-1 text-lg font-semibold">Last 14 days (mock)</div>
            </div>
            <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
              Export CSV
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {AI_MODELS.map((m, idx) => (
              <div
                key={m.key}
                className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <div className="text-sm font-semibold">{m.label}</div>
                <div className="mt-1 text-2xl font-semibold">
                  {28 + idx * 7}%
                </div>
                <div className="mt-1 text-sm text-white/65">
                  Trend: +{2 + idx}% this period
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-white/5 p-4 text-sm text-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
            Add a real chart here (Recharts/Visx) when you wire in real data.
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-sm text-white/60">Alerts (mock)</div>
          <div className="mt-1 text-lg font-semibold">Recent events</div>
          <div className="mt-4 space-y-3">
            {[
              {
                title: "Competitor started getting cited",
                detail: "claude: competitor.com outranked you for “AI SEO tools”.",
              },
              {
                title: "Visibility spike",
                detail: "chatgpt: /guides/ai-seo/citations mentions increased.",
              },
              {
                title: "Content gap detected",
                detail: "deepseek: missing entities “embedding index”, “RAG eval”.",
              },
            ].map((a) => (
              <div
                key={a.title}
                className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <div className="text-sm font-semibold">{a.title}</div>
                <div className="mt-1 text-sm text-white/65">{a.detail}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm text-white/60">Projects</div>
            <div className="mt-1 text-lg font-semibold">Scheduled scans</div>
          </div>
          <button className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-300">
            Add schedule
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              <div className="text-sm font-semibold">{p.domain}</div>
              <div className="mt-1 text-sm text-white/65">
                Daily at 02:00 · Last run {new Date(p.lastRunAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

