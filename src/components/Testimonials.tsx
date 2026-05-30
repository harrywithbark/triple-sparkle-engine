import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  {
    name: "Simran K.",
    quote:
      "Kiran completely transformed my hair. The balayage looks expensive — and it still looks fresh months later.",
  },
  {
    name: "Harleen B.",
    quote:
      "Best threading in Abbotsford, hands down. Iadalia is fast, precise, and somehow it barely hurts.",
  },
  {
    name: "Jasmine D.",
    quote:
      "Walked in tired, walked out feeling like a different person. The studio is gorgeous and the vibe is calm.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-taupe/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[10px] uppercase tracking-[0.35em] text-walnut font-medium">Loved Locally</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-espresso text-balance">
              What our guests say.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="bg-cream border border-cashmere rounded-lg p-8 md:p-10 h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                <div className="flex gap-1 text-walnut mb-6">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <blockquote className="font-display text-xl md:text-2xl leading-snug text-espresso/90 text-balance">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto pt-8 text-sm uppercase tracking-[0.2em] text-espresso/55 font-medium">
                  — {r.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
