import Link from "next/link";
import { Card } from "@/components/ui/card";
import { PROJECTS } from "@/lib/mock-data";

export default function ProjectsPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-white/60">Projects</div>
          <h1 className="mt-1 text-2xl font-semibold">Domains you track</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
            Import
          </button>
          <button className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-300">
            Create project
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="truncate text-lg font-semibold">{p.name}</div>
                <div className="mt-1 text-sm text-white/65">
                  {p.domain} · {p.niche}
                </div>
              </div>
              <div className="rounded-xl bg-white/5 px-3 py-2 text-sm shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                <span className="text-white/60">AI</span>{" "}
                <span className="font-semibold">{p.aiVisibilityScore}%</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/app/projects/${p.id}`}
                className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
              >
                View
              </Link>
              <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
                Run scan
              </button>
              <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
                Generate brief
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

