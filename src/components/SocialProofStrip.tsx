import { Sparkles } from "lucide-react";

const items = [
  "★★★★★ Local Favourite",
  "Master Colour Specialists",
  "Bridal & Event Glam",
  "Walk-Ins Welcome",
  "Modern Luxury Studio",
  "South Fraser Way",
  "Hair · Nails · Esthetics",
  "Trusted in Abbotsford since day one",
];

export function SocialProofStrip() {
  return (
    <div className="bg-cashmere/50 text-espresso py-4 overflow-hidden border-y border-cashmere">
      <div className="flex marquee-track marquee-left whitespace-nowrap will-change-transform">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-7 text-xs uppercase tracking-[0.25em] font-medium">
            <Sparkles className="w-4 h-4 text-walnut" aria-hidden="true" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
