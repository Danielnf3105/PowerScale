import Link from "next/link";
import { Card } from "@/components/ui/card";
import { AI_MODELS, PROJECTS } from "@/lib/mock-data";

export default function AppOverviewPage() {
  const avg =
    PROJECTS.reduce((acc, p) => acc + p.aiVisibilityScore, 0) / PROJECTS.length;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5">
          <div className="text-sm text-white/60">Projects</div>
          <div className="mt-1 text-3xl font-semibold">{PROJECTS.length}</div>
          <div className="mt-2 text-sm text-white/70">
            Track domains and AI mentions/citations.
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-sm text-white/60">Avg AI visibility</div>
          <div className="mt-1 text-3xl font-semibold">{Math.round(avg)}%</div>
          <div className="mt-2 text-sm text-white/70">
            A simple score derived from mentions/citations.
          </div>
        </Card>
        <Card className="p-5">
          <div className="text-sm text-white/60">Next run</div>
          <div className="mt-1 text-3xl font-semibold">Tonight</div>
          <div className="mt-2 text-sm text-white/70">
            Add cron jobs + notifications later.
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/60">Model targeting</div>
              <div className="mt-1 text-lg font-semibold">
                Optimize per AI system
              </div>
            </div>
            <Link
              href="/app/models"
              className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
            >
              Configure
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {AI_MODELS.map((m) => (
              <div
                key={m.key}
                className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <div className="text-sm font-semibold">{m.label}</div>
                <div className="mt-1 text-sm text-white/65">{m.focus}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/60">Quick actions</div>
              <div className="mt-1 text-lg font-semibold">
                Ship AI-ready content
              </div>
            </div>
            <Link
              href="/app/briefs"
              className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
            >
              Generate
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {[
              {
                title: "Generate a content brief",
                desc: "Headings + answer blocks + citations + internal links.",
              },
              {
                title: "Create FAQ schema",
                desc: "Add structured FAQ/HowTo for better retrieval + quoting.",
              },
              {
                title: "Entity coverage audit",
                desc: "Compare your page to competitors’ entity/topic coverage.",
              },
            ].map((a) => (
              <div
                key={a.title}
                className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                <div className="text-sm font-semibold">{a.title}</div>
                <div className="mt-1 text-sm text-white/65">{a.desc}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

