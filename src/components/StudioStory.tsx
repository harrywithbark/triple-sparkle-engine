import interior from "@/assets/salon-interior.jpg";
import { Reveal } from "./Reveal";

export function StudioStory() {
  return (
    <section id="studio" className="py-24 md:py-36 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <Reveal className="md:col-span-5">
          <span className="text-[10px] uppercase tracking-[0.35em] text-walnut font-medium">The Studio</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-espresso text-balance leading-[1.02]">
            A private lounge, <em className="not-italic text-walnut">not a chair in a row.</em>
          </h2>
          <p className="mt-6 text-base md:text-lg text-espresso/80 leading-relaxed">
            Warm light. Quiet music. Counters that stay clean. Triple 777 was
            built to feel less like a salon and more like a friend's
            beautifully appointed studio — somewhere you actually want to
            spend an afternoon.
          </p>
          <p className="mt-5 text-sm text-espresso/65 leading-relaxed bg-walnut/10 border-l-4 border-walnut pl-4 py-3 rounded-r">
            <strong className="text-espresso">Easy parking</strong> on South Fraser Way, ground floor
            access, wheelchair friendly entrance.
          </p>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-3 border-2 border-cashmere translate-x-6 translate-y-6 rounded-lg" aria-hidden="true" />
            <img
              src={interior}
              alt="Inside Triple 777 — bright, airy studio with natural light, clean styling stations"
              width={1536}
              height={1280}
              loading="lazy"
              className="relative w-full aspect-[5/4] object-cover rounded-lg shadow-lg"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
