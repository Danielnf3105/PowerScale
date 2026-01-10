"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

const nav = [
  { href: "/app", label: "Overview" },
  { href: "/app/projects", label: "Projects" },
  { href: "/app/models", label: "Model targeting" },
  { href: "/app/briefs", label: "Content briefs" },
  { href: "/app/monitoring", label: "Monitoring" },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-grid">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6">
        <aside className="hidden w-64 shrink-0 md:block">
          <div className="rounded-2xl bg-white/5 p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-sm">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400 text-slate-950 font-semibold">
                PS
              </div>
              <div>
                <div className="text-sm font-semibold">PowerScale</div>
                <div className="text-xs text-white/60">Demo dashboard</div>
              </div>
            </div>

            <nav className="mt-4 space-y-1">
              {nav.map((i) => {
                const active =
                  pathname === i.href || (i.href !== "/app" && pathname?.startsWith(i.href));
                return (
                  <Link
                    key={i.href}
                    href={i.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-3 py-2 text-sm text-white/75 hover:bg-white/8 hover:text-white",
                      active &&
                        "bg-white/8 text-white shadow-[inset_0_0_0_1px_rgba(34,211,238,0.20)]",
                    )}
                  >
                    <span>{i.label}</span>
                    {active ? (
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/90" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 rounded-xl bg-white/5 p-3 text-xs text-white/65">
              Replace mock data with real crawls, SERP, and model query logs.
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm text-white/60">PowerScale</div>
              <div className="text-lg font-semibold">AI SEO targeting</div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/"
                className="rounded-lg bg-white/8 px-3 py-2 text-sm text-white/80 hover:bg-white/12"
              >
                Back to site
              </Link>
              <Link
                href="/app/projects"
                className="rounded-lg bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-cyan-300"
              >
                New project
              </Link>
            </div>
          </header>

          {children}
        </div>
      </div>
    </div>
  );
}

