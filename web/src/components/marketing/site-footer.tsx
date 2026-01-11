import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-white/65">
          <div className="font-semibold text-white">PowerScale</div>
          <div className="mt-1">Arvow-inspired UI + extra AI SEO features.</div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/65">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/dashboard/batches/generate" className="hover:text-white">
            Demo dashboard
          </Link>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <a href="#faq" className="hover:text-white">
            FAQ
          </a>
        </div>
      </div>
    </footer>
  );
}

