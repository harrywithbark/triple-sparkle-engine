import { Sparkles } from "lucide-react";

const items = [
  "★★★★★  Local Favourite",
  "Master Colour Specialists",
  "Bridal & Event Glam",
  "Walk-Ins Welcome",
  "Modern Luxury Lounge",
  "South Fraser Way",
  "Hair · Nails · Esthetics",
  "Trusted in Abbotsford since day one",
];

export function SocialProofStrip() {
  return (
    <div className="bg-[var(--rose-bg)] text-onyx py-4 overflow-hidden border-y border-onyx/10">
      <div className="flex marquee-track marquee-left whitespace-nowrap will-change-transform">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-7 text-xs uppercase tracking-[0.25em]">
            <Sparkles className="w-3 h-3 text-[var(--gold-deep)]" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
