import Link from "next/link";
import { Card } from "@/components/ui/card";
import { AI_MODELS, getProject } from "@/lib/mock-data";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const project = getProject(projectId);

  if (!project) {
    return (
      <Card className="p-6">
        <div className="text-lg font-semibold">Project not found</div>
        <div className="mt-2 text-sm text-white/70">
          Check the URL or go back to Projects.
        </div>
        <div className="mt-4">
          <Link
            href="/app/projects"
            className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
          >
            Back to Projects
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm text-white/60">Project</div>
          <h1 className="mt-1 text-2xl font-semibold">{project.name}</h1>
          <div className="mt-2 text-sm text-white/65">
            {project.domain} · {project.niche}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/app/briefs"
            className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-300"
          >
            Generate brief
          </Link>
          <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
            Run scan
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="text-sm text-white/60">AI visibility (mock)</div>
          <div className="mt-1 text-3xl font-semibold">
            {project.aiVisibilityScore}%
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {AI_MODELS.map((m, idx) => {
              const value = Math.max(
                8,
                Math.min(
                  92,
                  project.aiVisibilityScore +
                    (idx % 2 === 0 ? 7 : -6) +
                    idx * 2,
                ),
              );
              return (
                <div
                  key={m.key}
                  className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                >
                  <div className="text-sm font-semibold">{m.label}</div>
                  <div className="mt-1 text-2xl font-semibold">{value}%</div>
                  <div className="mt-1 text-xs text-white/60">{m.focus}</div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-sm text-white/60">Recommendations</div>
          <div className="mt-3 space-y-3">
            {[
              "Add a short definition block under H1 for quotability.",
              "Create a FAQ section + FAQPage schema.",
              "Add internal links to 2 supporting guides.",
              "Cite 3 primary sources and add a references section.",
            ].map((r) => (
              <div
                key={r}
                className="rounded-xl bg-white/5 p-3 text-sm text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
              >
                {r}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-white/60">Top cited URLs</div>
            <div className="mt-1 text-lg font-semibold">This week (mock)</div>
          </div>
          <button className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12">
            Export
          </button>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            { url: "/guides/ai-seo/citations", cites: 28 },
            { url: "/compare/chatgpt-vs-claude", cites: 17 },
            { url: "/blog/how-rag-works", cites: 12 },
          ].map((u) => (
            <div
              key={u.url}
              className="rounded-xl bg-white/5 p-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              <div className="truncate text-sm font-semibold text-white/85">
                {u.url}
              </div>
              <div className="mt-1 text-sm text-white/60">{u.cites} cites</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

