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
    <section id="services" className="py-24 md:py-36 bg-ivory text-onyx">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--gold-deep)]">The Menu</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance">
              Three disciplines. <em className="not-italic text-[var(--gold-deep)]">One roof.</em>
            </h2>
            <p className="mt-5 text-onyx/65">
              A curated selection. Custom services available — just ask when
              you book.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-px bg-onyx/10 border border-onyx/10">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.08}>
              <div className="bg-ivory p-8 md:p-10 h-full">
                <cat.icon className="w-7 h-7 text-[var(--gold-deep)]" strokeWidth={1.25} />
                <h3 className="mt-5 font-display text-3xl">{cat.name}</h3>
                <ul className="mt-7 space-y-4">
                  {cat.items.map((it) => (
                    <li key={it.label} className="flex justify-between items-baseline gap-4 border-b border-onyx/10 pb-3">
                      <span className="text-sm text-onyx/85">{it.label}</span>
                      <span className="text-xs uppercase tracking-[0.15em] text-onyx/55 whitespace-nowrap">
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
              className="inline-flex items-center justify-center px-8 py-4 bg-onyx text-ivory text-xs uppercase tracking-[0.25em] hover:bg-[var(--gold-deep)] transition-colors"
            >
              See Full Menu & Book
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
