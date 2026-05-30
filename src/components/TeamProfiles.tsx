import kiran from "@/assets/kiran-portrait.jpg";
import iadalia from "@/assets/iadalia-portrait.jpg";
import { Reveal } from "./Reveal";

const team = [
  {
    name: "Kiran",
    role: "Founder · Master Stylist",
    img: kiran,
    bio: "Specializes in colour transformations, balayage, and bridal styling. Trained in modern South Asian and Western techniques. With 20+ years of experience.",
    tags: ["Colour", "Balayage", "Bridal", "Cut & Style"],
  },
  {
    name: "Iadalia",
    role: "Senior Esthetician",
    img: iadalia,
    bio: "Threading, waxing, facials, and nail artistry — known for a gentle hand and obsessive precision on brows. 17 years of dedicated service.",
    tags: ["Threading", "Facials", "Waxing", "Nail Art"],
  },
];

export function TeamProfiles() {
  return (
    <section id="team" className="py-24 md:py-36 bg-cashmere/30">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal>
          <div className="mb-16 md:mb-20 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.35em] text-walnut font-medium">The Artists</span>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-espresso text-balance">
              Two hands. <em className="not-italic text-walnut">One standard.</em>
            </h2>
            <p className="mt-5 text-base md:text-lg text-espresso/75 leading-relaxed">
              Every guest is paired with a specialist — never an assistant. 37 years of combined mastery at your service.
              Meet the women behind Triple 777.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.12}>
              <article className="group">
                <div className="relative overflow-hidden border-2 border-cashmere bg-cream rounded-lg">
                  <img
                    src={m.img}
                    alt={`${m.name} — ${m.role} at Triple 777`}
                    width={1024}
                    height={1280}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-espresso/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="font-display text-3xl text-cream">{m.name}</h3>
                    <p className="text-xs uppercase tracking-[0.25em] text-walnut mt-1 font-medium">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 text-base text-espresso/80 max-w-md leading-relaxed">{m.bio}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {m.tags.map((t) => (
                    <li key={t} className="text-xs uppercase tracking-[0.15em] border border-cashmere bg-cream text-espresso/70 px-3 py-2 rounded">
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
