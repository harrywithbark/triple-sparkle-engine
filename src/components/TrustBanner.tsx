import { Award, Heart, Star } from "lucide-react";
import { Reveal } from "./Reveal";

const trustMetrics = [
  {
    icon: Award,
    value: "37",
    label: "Years Combined Mastery",
    description: "Expertise you can trust",
  },
  {
    icon: Heart,
    value: "500+",
    label: "Happy Clients",
    description: "And counting",
  },
  {
    icon: Star,
    value: "4.9",
    label: "Star Rating",
    description: "On Google Reviews",
  },
];

export function TrustBanner() {
  return (
    <section className="py-16 md:py-20 bg-walnut/10 border-y border-walnut/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="grid grid-cols-3 gap-6 md:gap-12">
            {trustMetrics.map((metric, i) => (
              <div key={metric.label} className="text-center" style={{ animationDelay: `${i * 0.1}s` }}>
                <metric.icon className="w-8 h-8 md:w-10 md:h-10 text-walnut mx-auto mb-3" strokeWidth={1.5} aria-hidden="true" />
                <div className="font-display text-3xl md:text-5xl text-espresso font-semibold">{metric.value}</div>
                <div className="mt-2 text-sm md:text-base text-espresso font-medium">{metric.label}</div>
                <div className="mt-1 text-xs md:text-sm text-espresso/60">{metric.description}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
