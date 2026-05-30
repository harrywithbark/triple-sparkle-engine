import interior from "@/assets/salon-interior.jpg";
import { Reveal } from "./Reveal";

export function StudioStory() {
  return (
    <section id="studio" className="py-24 md:py-36 bg-onyx">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-16 items-center">
        <Reveal className="md:col-span-5">
          <span className="text-[10px] uppercase tracking-[0.35em] text-gold">The Studio</span>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory text-balance leading-[1.02]">
            A private lounge, <em className="not-italic text-gold">not a chair on a row.</em>
          </h2>
          <p className="mt-6 text-ivory/75 text-pretty">
            Warm light. Quiet music. Counters that stay clean. Triple 777 was
            built to feel less like a salon and more like a friend's
            beautifully appointed studio — somewhere you actually want to
            spend an afternoon.
          </p>
          <p className="mt-4 text-ivory/60 text-sm">
            32294 South Fraser Way, Abbotsford BC · easy parking, ground floor
            access, wheelchair friendly.
          </p>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-2 border border-gold/30 translate-x-4 translate-y-4" aria-hidden />
            <img
              src={interior}
              alt="Inside Triple 777 — warm lighting, leather chairs, gleaming mirrors"
              width={1536}
              height={1280}
              loading="lazy"
              className="relative w-full aspect-[5/4] object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
