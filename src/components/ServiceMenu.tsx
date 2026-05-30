import { Scissors, Sparkles, Flower2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { SITE } from "@/lib/site";

const categories = [
  {
    icon: Scissors,
    name: "Hair",
    items: [
      { label: "Precision Cut & Style", price: "from $45" },
      { label: "Full Colour / Root Touch-Up", price: "from $90" },
      { label: "Balayage & Highlights", price: "from $180" },
      { label: "Permanent Straightening", price: "from $250" },
      { label: "Bridal Styling", price: "from $150" },
    ],
  },
  {
    icon: Flower2,
    name: "Esthetics",
    items: [
      { label: "Brow Threading", price: "from $12" },
      { label: "Full Face Threading", price: "from $35" },
      { label: "Body Waxing", price: "from $20" },
      { label: "Hydrating Facial", price: "from $75" },
      { label: "Lash Tint & Lift", price: "from $65" },
    ],
  },
  {
    icon: Sparkles,
    name: "Nails",
    items: [
      { label: "Classic Manicure", price: "from $30" },
      { label: "Gel Manicure", price: "from $45" },
      { label: "Acrylic Full Set", price: "from $60" },
      { label: "Spa Pedicure", price: "from $50" },
      { label: "Nail Art (per nail)", price: "from $5" },
    ],
  },
];

export function ServiceMenu() {
  return (
    <section id="services" className="py-24 md:py-36 bg-cashmere/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.35em] text-walnut font-medium">The Menu</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-espresso text-balance">
              Three disciplines. <em className="not-italic text-walnut">One roof.</em>
            </h2>
            <p className="mt-5 text-base text-espresso/70 leading-relaxed">
              A curated selection. Custom services available — just ask when
              you book.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.08}>
              <div className="bg-cream border border-cashmere rounded-lg p-8 md:p-10 h-full hover:shadow-lg transition-shadow duration-300">
                <cat.icon className="w-8 h-8 text-walnut" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 font-display text-3xl text-espresso">{cat.name}</h3>
                <ul className="mt-7 space-y-5">
                  {cat.items.map((it) => (
                    <li key={it.label} className="flex justify-between items-baseline gap-4 border-b border-cashmere pb-4">
                      <span className="text-base text-espresso/85">{it.label}</span>
                      <span className="text-sm uppercase tracking-[0.15em] text-walnut font-medium whitespace-nowrap">
                        {it.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 text-center">
            <a
              href={SITE.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-espresso text-cream text-sm uppercase tracking-[0.2em] font-medium hover:bg-espresso-deep transition-colors min-h-[48px]"
            >
              See Full Menu & Book Online
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
