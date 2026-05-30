import kiran from "@/assets/kiran-portrait.jpg";
import iadalia from "@/assets/iadalia-portrait.jpg";
import { Reveal } from "./Reveal";

const team = [
  {
    name: "Kiran",
    role: "Founder · Master Stylist",
    img: kiran,
    bio: "Specializes in colour transformations, balayage, and bridal styling. Trained in modern South Asian and Western techniques.",
    tags: ["Colour", "Balayage", "Bridal", "Cut & Style"],
  },
  {
    name: "Iadalia",
    role: "Senior Esthetician",
    img: iadalia,
    bio: "Threading, waxing, facials, and nail artistry — known for a gentle hand and obsessive precision on brows.",
    tags: ["Threading", "Facials", "Waxing", "Nail Art"],
  },
];

export function TeamProfiles() {
  return (
    <section id="team" className="py-24 md:py-36 bg-onyx">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="mb-16 md:mb-20 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold">The Artists</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-ivory text-balance">
              Two hands. <em className="not-italic text-gold">One standard.</em>
            </h2>
            <p className="mt-5 text-ivory/70 text-pretty">
              Every guest is paired with a specialist — never an assistant.
              Meet the women behind Triple 777.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <article className="group">
                <div className="relative overflow-hidden border border-gold/30">
                  <img
                    src={m.img}
                    alt={`${m.name} — ${m.role} at Triple 777`}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-3xl text-ivory">{m.name}</h3>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold mt-1">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 text-ivory/75 max-w-md">{m.bio}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <li key={t} className="text-[10px] uppercase tracking-[0.2em] border border-ivory/20 text-ivory/70 px-3 py-1.5">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
