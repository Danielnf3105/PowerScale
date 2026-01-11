import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";

const nav = [
  { href: "#features", label: "Features" },
  { href: "#workflow", label: "Workflow" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-400 text-slate-950">
              PS
            </span>
            <span>PowerScale</span>
          </Link>
          <Badge className="hidden sm:inline-flex">AI SEO targeting</Badge>
        </div>

        <nav className="hidden items-center gap-6 text-sm text-white/80 md:flex">
          {nav.map((i) => (
            <a key={i.href} href={i.href} className="hover:text-white">
              {i.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/dashboard/batches/generate" variant="secondary" className="hidden sm:inline-flex">
            Open demo
          </ButtonLink>
          <ButtonLink href="#pricing" variant="primary">
            Get started
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}

