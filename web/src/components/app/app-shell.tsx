"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";

const navigationGroups = [
  {
    label: "Articles",
    items: [
      { href: "/dashboard/batches/generate", label: "Generate Articles" },
      { href: "/dashboard/batches/articles", label: "All Articles" },
      { href: "/dashboard/batches/editor", label: "AI SEO Editor" },
    ],
  },
  {
    label: "Blog Automation",
    items: [
      { href: "/dashboard/automation/autoblogs", label: "Campaigns & AutoBlogs" },
      { href: "/dashboard/automation/optimizers", label: "Site Optimizers" },
      { href: "/dashboard/automation/integrations", label: "Integrations" },
      { href: "/dashboard/automation/feeds", label: "Feeds" },
    ],
  },
  {
    label: "Customization",
    items: [
      { href: "/dashboard/customization/knowledge", label: "Knowledge Base" },
      { href: "/dashboard/customization/images", label: "Custom Images" },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === href;
    }
    return pathname?.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-[1920px] items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/dashboard/batches/generate" className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-purple-600 text-sm font-semibold text-white">
                A
              </div>
              <span className="font-semibold text-gray-900">Arvow</span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <select className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-700 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500">
              <option>Default Workspace</option>
            </select>

            <button
              onClick={() => setIsHelpOpen(true)}
              className="rounded-lg px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
            >
              Help & Support
            </button>

            <div className="h-8 w-8 rounded-full bg-gray-300"></div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1920px]">
        {/* Left Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white md:block">
          <nav className="p-4 h-[calc(100vh-73px)] overflow-y-auto">
            {navigationGroups.map((group) => (
              <div key={group.label} className="mb-6">
                <div className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                  {group.label}
                </div>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm transition-colors",
                          active
                            ? "bg-purple-50 font-medium text-purple-700"
                            : "text-gray-700 hover:bg-gray-50",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Footer widgets */}
            <div className="mt-8 space-y-2 border-t border-gray-200 pt-4">
              <Link
                href="/dashboard/backlinks"
                className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Purchase Backlinks
              </Link>
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                <div className="text-xs font-medium text-gray-900">Weekly Live Call</div>
                <div className="mt-1 text-xs text-gray-600">Every Tuesday, 2 PM EST</div>
                <a
                  href="https://example.com/live-call"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block w-full rounded-md bg-purple-600 px-3 py-1.5 text-center text-xs font-medium text-white hover:bg-purple-700"
                >
                  Join Our Weekly Live Call
                </a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Help & Support Modal */}
      {isHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setIsHelpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Help & Support</h2>
              <button
                onClick={() => setIsHelpOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3">
              <a
                href="https://docs.arvow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Read Documentation
              </a>
              <a
                href="https://training.arvow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Explore Training Videos
              </a>
              <a
                href="https://feedback.arvow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Request a Feature
              </a>
              <a
                href="mailto:support@arvow.com"
                className="block rounded-lg border border-gray-200 p-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
