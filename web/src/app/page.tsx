import { SiteHeader } from "@/components/marketing/site-header";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { Workflow } from "@/components/marketing/workflow";
import { Pricing } from "@/components/marketing/pricing";
import { FAQ } from "@/components/marketing/faq";
import { SiteFooter } from "@/components/marketing/site-footer";
import { ButtonLink } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Workflow />
        <section className="mx-auto max-w-6xl px-4 pb-4">
          <div className="rounded-3xl bg-gradient-to-br from-cyan-500/10 via-white/5 to-fuchsia-500/10 p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.10)]">
            <div className="grid gap-5 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm text-cyan-300/90">Extra features</div>
                <h3 className="mt-2 text-xl font-semibold">
                  Built-in modules you can extend
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  The demo dashboard includes: Projects, AI model targeting rules,
                  Content briefs, Schema generation, and Monitoring/alerts UI.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <ButtonLink href="/dashboard/batches/generate" size="lg">
                  Explore the dashboard
                </ButtonLink>
                <ButtonLink href="#pricing" variant="secondary" size="lg">
                  View pricing
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
        <Pricing />
        <FAQ />
      </main>
      <SiteFooter />
    </div>
  );
}

