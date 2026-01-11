import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "$29",
    tagline: "For solo creators testing AI visibility.",
    perks: ["1 project", "AI query mining", "Brief generator", "Basic tracking"],
  },
  {
    name: "Pro",
    price: "$99",
    highlight: true,
    tagline: "For teams shipping content weekly.",
    perks: [
      "Unlimited projects",
      "Per-model targeting",
      "Entity coverage + schema",
      "Alerts + exports",
    ],
  },
  {
    name: "Agency",
    price: "$299",
    tagline: "For agencies managing many clients.",
    perks: ["Client workspaces", "White-label reports", "API access", "Priority support"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8">
        <div className="text-sm text-cyan-300/90">Pricing</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
          Simple plans that scale with you
        </h2>
        <p className="mt-3 max-w-2xl text-white/70">
          This is a demo UI—replace pricing and billing logic whenever you’re ready.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <Card
            key={t.name}
            className={
              t.highlight
                ? "relative p-6 shadow-[0_0_0_1px_rgba(34,211,238,0.25),0_30px_120px_rgba(34,211,238,0.10)]"
                : "p-6"
            }
          >
            {t.highlight ? (
              <div className="absolute right-4 top-4 rounded-full bg-cyan-400/15 px-3 py-1 text-xs font-medium text-cyan-200 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.30)]">
                Most popular
              </div>
            ) : null}

            <div className="text-base font-semibold">{t.name}</div>
            <div className="mt-2 flex items-baseline gap-2">
              <div className="text-3xl font-semibold">{t.price}</div>
              <div className="text-sm text-white/60">/mo</div>
            </div>
            <p className="mt-2 text-sm text-white/70">{t.tagline}</p>

            <ul className="mt-5 space-y-2 text-sm text-white/75">
              {t.perks.map((p) => (
                <li key={p} className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <ButtonLink href="/dashboard/batches/generate" variant={t.highlight ? "primary" : "secondary"} className="w-full">
                Start with this plan
              </ButtonLink>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

