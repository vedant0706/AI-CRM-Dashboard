import { Wifi } from "lucide-react";
import { Card, SectionHeading } from "../ui";
import { currency } from "../../lib/format";

/**
 * The pipeline hero card showing total Pipeline Value with a polished gradient.
 * Updated for AICRM Dashboard branding.
 */
export function HeroCard({ value = 0, label = "Pipeline value" }) {
  return (
    <Card className="p-6">
      <SectionHeading title="Pipeline Goal" subtitle="Total closed-won value" to="/pipeline" />

      <div className="brand-gradient relative mt-5 overflow-hidden rounded-2xl p-5 text-white">
        {/* Decorative glow */}
        <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="relative flex items-start justify-between">
          <span className="font-display text-xl font-bold tracking-tight">
            AICRM
          </span>
          <Wifi className="h-6 w-6 opacity-90" />
        </div>

        <p className="relative mt-6 text-sm text-white/80">{label}</p>
        <p className="relative mt-1 font-display text-3xl font-extrabold tracking-tight">
          {currency(value)}
        </p>

        <div className="relative mt-6 flex items-center justify-between text-xs">
          <span className="tracking-[0.15em] text-white/70">PIPELINE • UPDATED</span>
          <span className="text-white/60">LIVE</span>
        </div>
      </div>
    </Card>
  );
}
