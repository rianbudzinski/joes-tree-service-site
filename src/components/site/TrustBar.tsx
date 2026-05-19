import { ShieldCheck, Wrench, Users, Handshake, BadgeCheck } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "Licensed & Insured", sub: "Full liability coverage" },
  { icon: Wrench, label: "Reliable Equipment", sub: "Pro-grade gear" },
  { icon: Users, label: "Locally Owned", sub: "Avon Park family" },
  { icon: Handshake, label: "Honest & Dependable", sub: "Treat you right" },
  { icon: BadgeCheck, label: "Free Estimates", sub: "No pressure quotes" },
];

export function TrustBar() {
  return (
    <section className="bg-forest-deep border-y border-forest">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-7">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {ITEMS.map((it) => (
            <div key={it.label} className="flex items-center gap-3">
              <div className="size-11 rounded-sm bg-forest-ink border border-gold/30 flex items-center justify-center shrink-0">
                <it.icon className="size-5 text-gold" />
              </div>
              <div className="leading-tight">
                <div className="text-cream text-sm font-semibold">{it.label}</div>
                <div className="text-cream/60 text-xs">{it.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
