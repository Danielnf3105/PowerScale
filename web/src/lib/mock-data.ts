export type AiModelKey = "chatgpt" | "claude" | "grok" | "deepseek";

export type Project = {
  id: string;
  name: string;
  domain: string;
  niche: string;
  aiVisibilityScore: number; // 0..100
  lastRunAt: string;
};

export const AI_MODELS: Array<{
  key: AiModelKey;
  label: string;
  focus: string;
}> = [
  { key: "chatgpt", label: "ChatGPT", focus: "Citations + structured answers" },
  { key: "claude", label: "Claude", focus: "Clarity + evidence + nuance" },
  { key: "grok", label: "Grok", focus: "Freshness + social context" },
  { key: "deepseek", label: "DeepSeek", focus: "Technical depth + precision" },
];

export const PROJECTS: Project[] = [
  {
    id: "acme-ai-seo",
    name: "Acme AI SEO",
    domain: "acme.com",
    niche: "SaaS / marketing",
    aiVisibilityScore: 68,
    lastRunAt: "2026-01-10T08:10:00Z",
  },
  {
    id: "northwind-guides",
    name: "Northwind Guides",
    domain: "northwind.io",
    niche: "Ecommerce / logistics",
    aiVisibilityScore: 53,
    lastRunAt: "2026-01-09T21:30:00Z",
  },
  {
    id: "devtools-hub",
    name: "DevTools Hub",
    domain: "devtools.example",
    niche: "Developer tools",
    aiVisibilityScore: 74,
    lastRunAt: "2026-01-10T12:45:00Z",
  },
];

export function getProject(projectId: string) {
  return PROJECTS.find((p) => p.id === projectId);
}

