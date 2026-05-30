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
    <section className="py-24 md:py-32 bg-[var(--rose-bg)] text-onyx">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[var(--gold-deep)]">Loved Locally</span>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">
              What our guests say.
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="bg-ivory border border-onyx/10 p-7 md:p-8 h-full flex flex-col">
                <div className="flex gap-0.5 text-[var(--gold-deep)] mb-5">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <blockquote className="font-display text-xl md:text-2xl leading-snug text-onyx/90 text-balance">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-auto pt-6 text-xs uppercase tracking-[0.2em] text-onyx/55">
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
